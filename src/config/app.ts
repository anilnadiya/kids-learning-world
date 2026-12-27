/**
 * Central application configuration & feature flags.
 * Flip flags here as new grades, mediums, and cloud sync roll out.
 */
export const APP_CONFIG = {
  name: "Kids Learning World",
  shortName: "Kids World",
  version: "1.7.0",
  swCacheVersion: "kids-learning-world-v8",
  dailyStarGoal: 5,
  maxProfilesLocal: 20,
  targetAges: "4–8",
  supportedMediums: ["en", "gu"] as const,
  // Feature flags for phased product expansion
  features: {
    std1To3Grades: false, // Turn on once Std 1–3 curriculum packs are authored
    cloudSync: false, // Turn on once MongoDB Atlas API routes are connected
    hindiMedium: false, // Future 3rd medium expansion
    printableWorksheets: false, // Future worksheet generator route
  },
} as const;
