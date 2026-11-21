// The taxonomy is this project's own synthesis; no published scheme spans it.
// Families are the top-level cut. Kinds refine a family.

export const FAMILIES = {
  measurement: {
    label: 'Measurement vs measurement',
    blurb: 'The same quantity, measured two ways, comes out different.',
  },
  anomaly: {
    label: 'Theory vs measurement',
    blurb: 'An accepted theory predicts one thing and the data show another, or an expected detection never arrives.',
  },
  unexplained: {
    label: 'Phenomenon without a theory',
    blurb: 'Something is reliably observed and no accepted theory accounts for it.',
  },
  contradiction: {
    label: 'Theory vs theory',
    blurb: 'Accepted theories, or parts of one theory, cannot all hold as stated.',
  },
  interpretive: {
    label: 'Interpretive',
    blurb: 'The formalism is agreed and works; what it says about the world is not agreed.',
  },
  naturalness: {
    label: 'Naturalness and typicality',
    blurb: 'Nothing contradicts anything, but a value or an initial condition looks unreasonably special.',
  },
} as const;

export const KINDS = {
  'measurement-tension': { family: 'measurement', label: 'Measurement tension' },
  'prediction-anomaly': { family: 'anomaly', label: 'Prediction vs measurement' },
  'missing-confirmation': { family: 'anomaly', label: 'Missing confirmation' },
  'no-theory': { family: 'unexplained', label: 'No theory' },
  'competing-theories': { family: 'unexplained', label: 'Competing theories, none accepted' },
  'not-computable': { family: 'unexplained', label: 'Theory exists, cannot be computed' },
  'internal-inconsistency': { family: 'contradiction', label: 'Internal inconsistency' },
  'inter-theory': { family: 'contradiction', label: 'Inter-theory inconsistency' },
  'limit-mismatch': { family: 'contradiction', label: 'Limit or level mismatch' },
  'rigor-gap': { family: 'contradiction', label: 'Existence or rigor gap' },
  'interpretation': { family: 'interpretive', label: 'Interpretation' },
  'fine-tuning': { family: 'naturalness', label: 'Fine-tuning' },
  'typicality': { family: 'naturalness', label: 'Typicality or measure' },
} as const;

export const REGIONS = {
  cosmology: 'Cosmology',
  astrophysics: 'Astrophysics',
  particle: 'Particle physics',
  gravity: 'Gravity',
  'quantum-foundations': 'Quantum foundations',
  'quantum-fields': 'Quantum field theory',
  'statistical': 'Thermodynamics and statistical physics',
  'condensed-matter': 'Condensed matter',
  classical: 'Classical physics',
  nuclear: 'Nuclear and hadronic',
  metrology: 'Precision measurement',
} as const;

export const STANDINGS = {
  open: 'Open',
  'partly-resolved': 'Partly resolved',
  resolved: 'Resolved',
  'disputed-as-problem': 'Disputed as a problem',
} as const;

export const TRENDS = { growing: 'Growing', stable: 'Stable', shrinking: 'Shrinking' } as const;

export const RELATIONS = {
  part_of: { out: 'is part of', back: 'includes' },
  conflicts_with: { out: 'conflicts with', back: 'conflicts with' },
  bears_on: { out: 'bears on', back: 'is affected by' },
  would_resolve: { out: 'would be resolved together with', back: 'would be resolved together with' },
  presupposes: { out: 'presupposes', back: 'is presupposed by' },
  same_origin_as: { out: 'may share an origin with', back: 'may share an origin with' },
  shares_input_with: { out: 'shares an input with', back: 'shares an input with' },
  trades_off_with: { out: 'trades off against', back: 'trades off against' },
  parallels: { out: 'parallels', back: 'parallels' },
} as const;

export const LEVELS = { 1: 'Curious', 2: 'Student', 3: 'Researcher' } as const;

export type Family = keyof typeof FAMILIES;
export const keys = <T extends object>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
