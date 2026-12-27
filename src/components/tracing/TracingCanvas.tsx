"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Eraser, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ToyButton } from "@/components/ui/ToyButton";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";

const PEN_COLORS = ["#0EA5E9", "#EC4899", "#10B981", "#F59E0B", "#8B5CF6", "#27324A"];
const BRUSH_SIZES = [
  { id: "s", size: 8, label: "S" },
  { id: "m", size: 14, label: "M" },
  { id: "l", size: 22, label: "L" },
];

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  color: string;
  size: number;
  points: Point[];
}

interface TracingCanvasProps {
  guideText: string;
  cursive?: boolean;
  gujarati?: boolean;
  onComplete?: () => void;
  height?: number;
  completed?: boolean;
  showGuideToggle?: boolean;
}

export function TracingCanvas({
  guideText,
  cursive = false,
  gujarati = false,
  onComplete,
  height = 310,
  completed = false,
  showGuideToggle = true,
}: TracingCanvasProps) {
  const { medium, sfx } = useApp();
  const labels = t(medium);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const isDrawingRef = useRef(false);

  const [color, setColor] = useState(PEN_COLORS[0]);
  const [brushSize, setBrushSize] = useState(14);
  const [showGuide, setShowGuide] = useState(true);
  const [hasStrokes, setHasStrokes] = useState(false);

  const drawGuide = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      // Soft four-line writing paper background
      ctx.save();
      ctx.fillStyle = "#FFFDF7";
      ctx.fillRect(0, 0, w, h);

      // Horizontal ruled lines (kid notebook style!)
      const topY = h * 0.22;
      const midY = h * 0.5;
      const baseY = h * 0.78;
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#DBEAFE";
      ctx.beginPath();
      ctx.moveTo(16, topY);
      ctx.lineTo(w - 16, topY);
      ctx.moveTo(16, baseY);
      ctx.lineTo(w - 16, baseY);
      ctx.stroke();

      ctx.strokeStyle = "#FDE68A";
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(16, midY);
      ctx.lineTo(w - 16, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      if (showGuide && guideText) {
        const isLong = guideText.length > 2;
        const fontSize = isLong ? Math.min(w * 0.28, h * 0.44) : Math.min(w * 0.54, h * 0.66);
        const fontFamily = cursive
          ? '"Dancing Script", cursive'
          : gujarati
          ? '"Noto Sans Gujarati", sans-serif'
          : '"Fredoka", sans-serif';

        ctx.font = `700 ${Math.round(fontSize)}px ${fontFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(148, 163, 184, 0.26)";
        ctx.fillText(guideText, w / 2, h / 2 + 4);

        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
        ctx.setLineDash([7, 7]);
        ctx.strokeText(guideText, w / 2, h / 2 + 4);
        ctx.setLineDash([]);
      }
      ctx.restore();
    },
    [guideText, cursive, gujarati, showGuide]
  );

  const renderAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(200, Math.round(rect.width));
    const h = Math.max(200, Math.round(rect.height));

    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGuide(ctx, w, h);

    const drawStroke = (stroke: Stroke) => {
      if (stroke.points.length === 0) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.size;

      if (stroke.points.length === 1) {
        const p = stroke.points[0];
        ctx.beginPath();
        ctx.arc(p.x, p.y, stroke.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length - 1; i++) {
          const midX = (stroke.points[i].x + stroke.points[i + 1].x) / 2;
          const midY = (stroke.points[i].y + stroke.points[i + 1].y) / 2;
          ctx.quadraticCurveTo(stroke.points[i].x, stroke.points[i].y, midX, midY);
        }
        const last = stroke.points[stroke.points.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      }
      ctx.restore();
    };

    for (const stroke of strokesRef.current) drawStroke(stroke);
    if (activeStrokeRef.current) drawStroke(activeStrokeRef.current);
  }, [drawGuide]);

  // Reset strokes when the guide character changes
  useEffect(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setHasStrokes(false);
    renderAll();
  }, [guideText, cursive, gujarati, renderAll]);

  useEffect(() => {
    renderAll();
    window.addEventListener("resize", renderAll);
    return () => window.removeEventListener("resize", renderAll);
  }, [renderAll]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    activeStrokeRef.current = {
      color,
      size: brushSize,
      points: [getPoint(e)],
    };
    renderAll();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    activeStrokeRef.current.points.push(getPoint(e));
    renderAll();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (activeStrokeRef.current && activeStrokeRef.current.points.length > 0) {
      strokesRef.current.push(activeStrokeRef.current);
      setHasStrokes(true);
    }
    activeStrokeRef.current = null;
    renderAll();
  };

  const handleUndo = () => {
    sfx("click");
    strokesRef.current.pop();
    setHasStrokes(strokesRef.current.length > 0);
    renderAll();
  };

  const handleClear = () => {
    sfx("click");
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setHasStrokes(false);
    renderAll();
  };

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border-2 border-slate-200 p-2.5">
        {/* Colors */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {PEN_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Color ${c}`}
              onClick={() => {
                sfx("click");
                setColor(c);
              }}
              className={cn(
                "w-8 h-8 rounded-full border-2 cursor-pointer transition-transform",
                color === c ? "scale-115 border-[#27324A] shadow-sm" : "border-white hover:scale-105"
              )}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        {/* Brush sizes + Guide toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {BRUSH_SIZES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBrushSize(b.size)}
                className={cn(
                  "w-8 h-8 rounded-lg font-display font-bold text-xs cursor-pointer transition-colors",
                  brushSize === b.size ? "bg-white text-[#27324A] shadow-sm" : "text-slate-500"
                )}
              >
                {b.label}
              </button>
            ))}
          </div>
          {showGuideToggle && (
            <button
              type="button"
              onClick={() => setShowGuide((g) => !g)}
              className={cn(
                "px-3 h-9 rounded-xl text-xs font-display font-bold border-2 cursor-pointer transition-colors",
                showGuide
                  ? "bg-sky-100 text-sky-700 border-sky-300"
                  : "bg-slate-100 text-slate-600 border-slate-200"
              )}
            >
              {showGuide
                ? medium === "gu"
                  ? "માર્ગદર્શક ચાલુ"
                  : "Guide On"
                : medium === "gu"
                ? "માર્ગદર્શક બંધ"
                : "Guide Off"}
            </button>
          )}
        </div>
      </div>

      {/* Canvas Pad */}
      <div className="relative rounded-3xl overflow-hidden border-4 border-sky-200 shadow-inner bg-[#FFFDF7]">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full touch-none cursor-crosshair block"
          style={{ height }}
        />
        {!hasStrokes && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/85 border border-sky-200 text-xs font-bold text-sky-700 whitespace-nowrap">
            {medium === "gu" ? "આંગળી કે માઉસથી ઘૂંટો ✍️" : "Trace with your finger or mouse ✍️"}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ToyButton variant="white" size="sm" onClick={handleUndo} disabled={!hasStrokes}>
            <RotateCcw className="w-4 h-4" />
            {labels.undo}
          </ToyButton>
          <ToyButton variant="white" size="sm" onClick={handleClear} disabled={!hasStrokes}>
            <Eraser className="w-4 h-4" />
            {labels.clear}
          </ToyButton>
        </div>
        {onComplete && (
          <ToyButton
            variant={completed ? "sun" : "meadow"}
            size="md"
            disabled={!hasStrokes}
            onClick={onComplete}
          >
            <Sparkles className="w-4 h-4" />
            {completed ? labels.learned : labels.markLearned}
          </ToyButton>
        )}
      </div>
    </div>
  );
}
