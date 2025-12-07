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
  { religion: "Hindu", total: 64.59, educated: 64.59, working: 64.59 },
  { religion: "Muslim", total: 5.22, educated: 5.22, working: 5.22 },
  { religion: "Christian", total: 2.64, educated: 2.64, working: 2.64 },
  { religion: "Sikh", total: 0.78, educated: 0.78, working: 0.78 },
  { religion: "Buddhist", total: 0.86, educated: 0.86, working: 0.86 },
  { religion: "Jain", total: 0.19, educated: 0.19, working: 0.19 },
  { religion: "Other", total: 0.59, educated: 0.59, working: 0.59 },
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
    working: 3657,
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
  }
];

// -----------------------------------------------------------------------------
// Export the data (using precomputed if available, otherwise generate)
// -----------------------------------------------------------------------------

export const STATE_RELIGION_DATA = PRECOMPUTED_STATE_RELIGION_DATA;

// -----------------------------------------------------------------------------
// Key insights
// -----------------------------------------------------------------------------

export const KEY_INSIGHTS = [
  {
    id: 1,
    title: 'The Education-Workforce Gap',
    description: 'Some states with large educated populations show surprisingly low workforce engagement.',
    highlightStates: ['Uttar Pradesh', 'Bihar', 'Rajasthan'],
  },
  {
    id: 2,
    title: 'Religion-Specific Patterns',
    description: 'Religion-specific workforce trends vary dramatically between states.',
    highlightReligions: ['Muslim', 'Christian', 'Jain'],
  },
  {
    id: 3,
    title: 'Urban vs Rural Divide',
    description: 'Urban states push women toward service industries; rural states stay agriculture-heavy.',
    highlightStates: ['Delhi', 'Maharashtra', 'Bihar', 'Uttar Pradesh'],
  },
  {
    id: 4,
    title: 'Agriculture Dominance',
    description: 'Agriculture remains dominant for working women in many states.',
    highlightIndustry: 'A',
  },
  {
    id: 5,
    title: 'Service Sector Growth',
    description: 'Service sector participation is highest among urban women, especially in education and health.',
    highlightIndustry: ['P', 'Q'],
  },
  {
    id: 6,
    title: 'Manufacturing Clusters',
    description: 'Manufacturing shows strong variation by religion and concentrated in specific industrial states.',
    highlightIndustry: 'C',
  },
];