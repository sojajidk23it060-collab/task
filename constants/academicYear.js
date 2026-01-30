// Global academic year setting used for display mapping and promotion logic.
// Functional year tracking
let _currentAcademicYear = 2025;

// Constant base for label mapping (Year 1 - 2025, Year 2 - 2024, etc.)
// This ensures UI labels stay consistent as requested by the user.
const LABEL_BASE_YEAR = 2025;

// Getter function for current academic year (Functional)
export const getCurrentAcademicYear = () => _currentAcademicYear;

// Update the academic year value (Functional)
export const setCurrentAcademicYear = (year) => {
  _currentAcademicYear = year;
};

/**
 * Get the joining/batch year for a specific level based on the static mapping.
 * Year 1 -> 2025
 * Year 2 -> 2024
 * Year 3 -> 2023
 * Year 4 -> 2022
 */
export const getJoiningYearForLevel = (yearLevel) => {
  const level = parseInt(yearLevel, 10) || 1;
  return LABEL_BASE_YEAR - (level - 1);
};

/**
 * Standard utility for a unified display label
 * e.g., "Year 1 – 2025"
 */
export const getYearDisplayLabel = (yearLevel) => {
  const level = parseInt(yearLevel, 10) || 1;
  const cohort = getJoiningYearForLevel(level);
  return `Year ${level} – ${cohort}`;
};
