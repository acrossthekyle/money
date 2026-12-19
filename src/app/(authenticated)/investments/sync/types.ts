export type Payout = {
  month: string;
  amount: string;
};

export type Result = {
  current: string;
  symbol: string;
  yield: number | null;
  payouts: Payout[];
};

export type Quote = {
  current: number;
  symbol: string;
};

export type Dividend = {
  amount: string;
  date: string;
};
