import data from "./subjects.json";

// The subject lists are the full catalogue of subjects available at each
// level in the pre-2025 NERDC curriculum. They are not a per-year offering.
// No student takes every subject in a list. See README for the source note.
export const subjectsData: Record<string, string[]> = data;

export type SubjectData = Record<string, string[]>;

// Short label for the curriculum this data comes from.
export const CURRICULUM = "Pre-2025 NERDC curriculum";

// Source for the subject names.
export const SOURCE =
  "https://www.nerdc.gov.ng/content_manager/pdf_files/nerdc_publications.pdf";

export const LEVELS = Object.keys(subjectsData).sort();
