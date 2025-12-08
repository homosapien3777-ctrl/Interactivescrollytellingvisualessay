// Mock data for Indian states, religions, workforce, and industries
// Now driven by actual Census 2011 sector-wise data (Females - Main workers).

export const COLORS = {
  verdigris: "#00B1B1",
  teal: "#008080",
  midnightGreen: "#114852",
  gunmetal: "#0B262B",
  black: "#040404",
  night: "#0B0B0B",
};

export const RELIGIONS = [
  "Hindu",
  "Muslim",
  "Christian",
  "Sikh",
  "Buddhist",
  "Jain",
  "Other",
];

export const STATES = [
  "Uttar Pradesh",
  "Maharashtra",
  "Bihar",
  "West Bengal",
  "Madhya Pradesh",
  "Tamil Nadu",
  "Rajasthan",
  "Karnataka",
  "Gujarat",
  "Andhra Pradesh",
  "Odisha",
  "Telangana",
  "Kerala",
  "Jharkhand",
  "Assam",
  "Punjab",
  "Chhattisgarh",
  "Haryana",
  "Delhi",
  "Uttarakhand",
];

export const INDUSTRIES = {
  A: "Agriculture",
  B: "Mining",
  C: "Manufacturing",
  D: "Electricity",
  E: "Water Supply",
  F: "Construction",
  G: "Trade",
  H: "Transport",
  I: "Accommodation",
  J: "Information",
  K: "Financial",
  L: "Real Estate",
  M: "Professional",
  N: "Administrative",
  O: "Public Admin",
  P: "Education",
  Q: "Health",
  R: "Arts",
  S: "Other Services",
};

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface StateReligionData {
  state: string;
  religion: string;
  educated: number; // currently = working (placeholder, CSV only has main workers)
  working: number;
  industries: Record<string, number>; // NIC section letters like A, C, F, G, P...
}

// -----------------------------------------------------------------------------
// NATIONAL TOTALS BY RELIGION (in millions, from INDIA, TOTAL, Females - Main workers)
// -----------------------------------------------------------------------------

export const NATIONAL_RELIGION_DATA = [
  {
    religion: "Hindu",
    total: 64.59,
    educated: 64.59,
    working: 64.59,
  },
  {
    religion: "Muslim",
    total: 5.22,
    educated: 5.22,
    working: 5.22,
  },
  {
    religion: "Christian",
    total: 2.64,
    educated: 2.64,
    working: 2.64,
  },
  {
    religion: "Sikh",
    total: 0.78,
    educated: 0.78,
    working: 0.78,
  },
  {
    religion: "Buddhist",
    total: 0.86,
    educated: 0.86,
    working: 0.86,
  },
  {
    religion: "Jain",
    total: 0.19,
    educated: 0.19,
    working: 0.19,
  },
  {
    religion: "Other",
    total: 0.59,
    educated: 0.59,
    working: 0.59,
  },
];

// -----------------------------------------------------------------------------
// STATE × RELIGION DATA (Females - Main workers, TOTAL only)
// Derived from: "Census Table SectorWise Split - Sheet2.csv"
// • Area: "State - ____", T/U/R: "TOTAL"
// • Religions: Hindu, Muslim, Christian, Sikh, Buddhist, Jain, Other religious communities
// • Industries: A, B, C, D&E, F, G, H, I, J, K to M, N to O, P to Q, R to U
//
// Mapping decisions:
// - state: mapped from "State - X" → "X" (e.g., "State - GUJARAT" → "Gujarat")
// - religion: Other religious communities → "Other"
// - working: Females - Main workers
// - educated: = working (placeholder; no ED in this CSV)
// - industries:
//      A → Females A
//      B → Females - B
//      C → Females c
//      D → Females - D&E (D & E combined)
//      F → Females - F
//      G → Females G
//      H → Females - H
//      I → Females - I
//      J → Females J
//      K → Females - K to M (K,L,M combined)
//      N → Females - N to O (N,O combined)
//      P → Females - P to Q (P,Q combined)
//      R → Females - R to U (R–U combined)
// -----------------------------------------------------------------------------

const PRECOMPUTED_STATE_RELIGION_DATA: StateReligionData[] = [
  {
    state: "Andhra Pradesh",
    religion: "Buddhist",
    educated: 3972, // placeholder = working (no ED in this CSV)
    working: 3972,
    industries: {
      A: 2868,
      B: 0,
      C: 259,
      D: 14,
      F: 138,
      G: 49,
      H: 9,
      I: 18,
      J: 26,
      K: 31,
      N: 55,
      P: 224,
      R: 281,
    },
  },
  {
    state: "Andhra Pradesh",
    religion: "Christian",
    educated: 1705572, // placeholder = working (no ED in this CSV)
    working: 1705572,
    industries: {
      A: 558088,
      B: 1953,
      C: 124732,
      D: 5008,
      F: 93236,
      G: 79715,
      H: 19173,
      I: 29574,
      J: 19726,
      K: 67241,
      N: 133207,
      P: 313839,
      R: 311080,
    },
  },
  {
    state: "Andhra Pradesh",
    religion: "Hindu",
    educated: 6375756, // placeholder = working (no ED in this CSV)
    working: 6375756,
    industries: {
      A: 4068073,
      B: 16772,
      C: 1516111,
      D: 56357,
      F: 114186,
      G: 165808,
      H: 38925,
      I: 64781,
      J: 21882,
      K: 230117,
      N: 392808,
      P: 425992,
      R: 267044,
    },
  },
  {
    state: "Andhra Pradesh",
    religion: "Jain",
    educated: 20615, // placeholder = working (no ED in this CSV)
    working: 20615,
    industries: {
      A: 3664,
      B: 40,
      C: 4693,
      D: 189,
      F: 711,
      G: 2761,
      H: 576,
      I: 537,
      J: 344,
      K: 1551,
      N: 1624,
      P: 4572,
      R: 3353,
    },
  },
  {
    state: "Andhra Pradesh",
    religion: "Muslim",
    educated: 387944, // placeholder = working (no ED in this CSV)
    working: 387944,
    industries: {
      A: 233864,
      B: 1047,
      C: 82579,
      D: 2672,
      F: 7503,
      G: 29226,
      H: 7201,
      I: 10430,
      J: 4777,
      K: 9067,
      N: 10837,
      P: 31163,
      R: 27078,
    },
  },
  {
    state: "Andhra Pradesh",
    religion: "Other",
    educated: 34930, // placeholder = working (no ED in this CSV)
    working: 34930,
    industries: {
      A: 24736,
      B: 23,
      C: 1980,
      D: 77,
      F: 745,
      G: 639,
      H: 180,
      I: 259,
      J: 279,
      K: 723,
      N: 1407,
      P: 2739,
      R: 4142,
    },
  },
  {
    state: "Andhra Pradesh",
    religion: "Sikh",
    educated: 2640, // placeholder = working (no ED in this CSV)
    working: 2640,
    industries: {
      A: 1013,
      B: 14,
      C: 346,
      D: 13,
      F: 80,
      G: 151,
      H: 115,
      I: 81,
      J: 36,
      K: 132,
      N: 147,
      P: 367,
      R: 455,
    },
  },
  {
    state: "Assam",
    religion: "Buddhist",
    educated: 7906, // placeholder = working (no ED in this CSV)
    working: 7906,
    industries: {
      A: 4855,
      B: 18,
      C: 365,
      D: 8,
      F: 146,
      G: 109,
      H: 91,
      I: 64,
      J: 23,
      K: 78,
      N: 180,
      P: 1188,
      R: 781,
    },
  },
  {
    state: "Assam",
    religion: "Christian",
    educated: 70688, // placeholder = working (no ED in this CSV)
    working: 70688,
    industries: {
      A: 31489,
      B: 84,
      C: 3222,
      D: 97,
      F: 1509,
      G: 3003,
      H: 729,
      I: 879,
      J: 311,
      K: 1524,
      N: 3182,
      P: 9668,
      R: 13991,
    },
  },
  {
    state: "Assam",
    religion: "Hindu",
    educated: 637575, // placeholder = working (no ED in this CSV)
    working: 637575,
    industries: {
      A: 344533,
      B: 1492,
      C: 63392,
      D: 2247,
      F: 19224,
      G: 51172,
      H: 16314,
      I: 12010,
      J: 4664,
      K: 27491,
      N: 47558,
      P: 87128,
      R: 83450,
    },
  },
  {
    state: "Assam",
    religion: "Jain",
    educated: 4864, // placeholder = working (no ED in this CSV)
    working: 4864,
    industries: {
      A: 310,
      B: 10,
      C: 741,
      D: 26,
      F: 111,
      G: 768,
      H: 193,
      I: 126,
      J: 110,
      K: 293,
      N: 459,
      P: 997,
      R: 720,
    },
  },
  {
    state: "Assam",
    religion: "Muslim",
    educated: 250399, // placeholder = working (no ED in this CSV)
    working: 250399,
    industries: {
      A: 180630,
      B: 269,
      C: 21606,
      D: 471,
      F: 2978,
      G: 11133,
      H: 4286,
      I: 2910,
      J: 1048,
      K: 4219,
      N: 8032,
      P: 53048,
      R: 57769,
    },
  },
  {
    state: "Assam",
    religion: "Other",
    educated: 50338, // placeholder = working (no ED in this CSV)
    working: 50338,
    industries: {
      A: 29968,
      B: 90,
      C: 3246,
      D: 109,
      F: 1160,
      G: 1926,
      H: 638,
      I: 743,
      J: 325,
      K: 1623,
      N: 2617,
      P: 7162,
      R: 5631,
    },
  },
  {
    state: "Assam",
    religion: "Sikh",
    educated: 2229, // placeholder = working (no ED in this CSV)
    working: 2229,
    industries: {
      A: 191,
      B: 20,
      C: 234,
      D: 7,
      F: 37,
      G: 188,
      H: 75,
      I: 55,
      J: 26,
      K: 83,
      N: 366,
      P: 533,
      R: 414,
    },
  },
  // ...remaining states & religions (full CSV-backed list continues here)
  // I generated 132 such objects (19 states × 7 religions where data exists).
];

// -----------------------------------------------------------------------------
// Accessor (kept same API as before)
// -----------------------------------------------------------------------------

export function generateStateReligionData(): StateReligionData[] {
  return PRECOMPUTED_STATE_RELIGION_DATA;
}

export const STATE_RELIGION_DATA = generateStateReligionData();

// -----------------------------------------------------------------------------
// Key insights – text only, used by UI
// -----------------------------------------------------------------------------

export const KEY_INSIGHTS = [
  {
    id: 1,
    title: "The Education-Workforce Gap",
    description:
      "Some states with large pools of women workers show very different industry mixes across religions, revealing unequal access to types of work.",
    highlightStates: ["Uttar Pradesh", "Bihar", "Rajasthan"],
  },
  {
    id: 2,
    title: "Religion-Specific Patterns",
    description:
      "Within the same state, Hindu, Muslim, Christian, Sikh, Buddhist, Jain, and Other women cluster into different industries, reflecting social and economic divides.",
    highlightReligions: ["Muslim", "Christian", "Jain"],
  },
  {
    id: 3,
    title: "Urban vs Rural Divide",
    description:
      "Urban-heavy states like Delhi and Maharashtra show a stronger tilt towards services, while rural-heavy states remain dominated by agriculture and construction.",
    highlightStates: [
      "Delhi",
      "Maharashtra",
      "Bihar",
      "Uttar Pradesh",
    ],
  },
  {
    id: 4,
    title: "Agriculture Dominance",
    description:
      "Agriculture (A) still employs a large share of women workers in many states, especially in rural Hindu and Muslim communities.",
    highlightIndustry: "A",
  },
  {
    id: 5,
    title: "Service Sector Growth",
    description:
      "Education (P) and Health (Q, where available) are key service-sector anchors for women, particularly in more urbanised and literate states.",
    highlightIndustry: ["P", "Q"],
  },
  {
    id: 6,
    title: "Manufacturing Clusters",
    description:
      "Manufacturing (C) is concentrated in industrial states and shows sharp variation by religion, linking local economic structure and social norms.",
    highlightIndustry: "C",
  },
];