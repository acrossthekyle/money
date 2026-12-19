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
