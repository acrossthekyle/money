export type Payout = {
  month: string;
  amount: string;
};

export type FinnhubQuoteResponse = {
  c: number;  // current price
  d: number;  // change
  dp: number; // percent change
  h: number;  // high price
  l: number;  // low price
  o: number;  // open price
  pc: number; // previous price
};

export type AlphaVantageDividendEntry = {
  ex_dividend_date: string;
  declaration_date: string;
  record_date: string;
  payment_date: string;
  amount: string;
};

export type AlphaVantageDividendsResponse = {
  symbol?: string;
  data?: AlphaVantageDividendEntry[];
  Information?: string;
};

export type GetResult = {
  current: string;
  symbol: string;
  yield: number | null;
  payouts: Payout[];
};
