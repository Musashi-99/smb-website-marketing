/**
 * The product defines four plans. Prices, limits, trial terms and currency are NOT confirmed,
 * so none are stored here. To publish: fill every field, then set `confirmed: true`.
 * The page renders amounts only when `confirmed` is true.
 */
export type Plan = {
  id: 'free' | 'basic' | 'pro' | 'enterprise';
  name: string;
  monthly: number | null;
  yearly: number | null;
  /** Short limit lines, e.g. "3 branches". */
  limits: string[];
};

export const pricing: { confirmed: boolean; currency: string | null; trial: string | null; plans: Plan[] } = {
  confirmed: false,
  currency: null,
  trial: null,
  plans: [
    { id: 'free', name: 'Free', monthly: null, yearly: null, limits: [] },
    { id: 'basic', name: 'Basic', monthly: null, yearly: null, limits: [] },
    { id: 'pro', name: 'Pro', monthly: null, yearly: null, limits: [] },
    { id: 'enterprise', name: 'Enterprise', monthly: null, yearly: null, limits: [] },
  ],
};
