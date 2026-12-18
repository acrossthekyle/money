export type Holding = {
  balance: string;
  id: string;
  interest: string;
  kind: string;
  limit: string;
  name: string;
  plaid: string;
  type: string;
  updated: string;
  zillow?: string;
};

export type Budget = {
  id: string;
  parent: string;
  name: string;
  amount: string;
  category: string;
  type: string;
  transferee: string;
  start: string;
  end: string;
  schedule: string;
  omissions: string[];
  holding?: {
    from: string;
    to: string;
  };
};

export type Connection = {
  holdings: string[];
  id: string;
  institution: string;
  name: string;
  token: string;
  type: string;
  updated: string;
};

export type InvestmentPayout = {
  amount: string;
  date: string;
  total: string;
};

export type Investment = {
  id: string;
  name: string;
  quantity: string;
  symbol: string;
  parent: string;
  current: string;
  yield: number | null;
  payouts: InvestmentPayout[];
};

export type ValuationArchive = {
  date: string;
  amount: string;
};

export type Valuation = {
  id: string;
  parent: string;
  current: string;
  history: ValuationArchive[];
  updated: string;
};

export type Generic = {
  id: string;
  value: string;
};

export type Record = Generic | Holding | Budget | Connection | Investment | Valuation;

export type CalendarTransaction = {
  budget: Budget;
  holding: {
    from: string;
    to: string;
  };
  holdingType: string;
  iterations: string[];
  isTransfer: boolean;
  transfereeHoldingType: string;
  transfereeType: 'receiver' | 'sender';
};

export type CalendarAmount = {
  budget: string;
  amount: number;
};

export type CalendarReturn = {
  amount: number | null;
  isPositive: boolean;
  label: string;
  type: string;
};

export type CalendarDay = {
  balance: number;
  budgets: Budget[],
  credits: CalendarAmount[];
  dateable: Dateable;
  debits: CalendarAmount[];
  return: CalendarReturn;
};

export type Dateable = {
  date: Date;
  day: string;
  display: string;
  isBeforeToday: boolean;
  iso: string;
  isInMonth: boolean;
  isThisMonth: boolean;
  isToday: boolean;
  month: string;
  today: {
    date: Date;
    day: string;
    month: string;
    iso: string;
    year: string;
  };
  weekdayFull: string;
  year: string;
  zone: string;
};

export type UseConfirmConfig = {
  confirmButtonText?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  input?: any;
  inputOptions?: object;
  inputValidator?: (value: string) => string;
  target?: string;
  title?: string;
  text?: string;
};

export type StoreData = {
  budgets: Budget[];
  connections: Connection[];
  holdings: Holding[];
  investments: Investment[];
  pinned: string;
  valuations: Valuation[];
  zone: string;
};

export type StoreBudgetsSlice = {
  budgets: {
    id: string;
    items: Budget[];
    removeBudget: (id: string) => void;
    set: (items: Budget[]) => void;
    setBudgets: (items: Budget[]) => void;
    setId: (id: string) => void;
    select: () => Budget[];
    selectBudget: (id?: string) => Budget | undefined;
  };
};

export type StoreDateSlice = {
  date: {
    value: Dateable | null;
    zone: string;
    setDateable: (value: Dateable) => void;
    setZone: (zone: string) => void;
    select: () => Dateable | null;
    selectPersisted: () => string | null;
    selectZone: () => string;
  };
};

export type StoreForecastsSlice = {
  forecasts: {
    calendar: CalendarDay[];
    year: Array<CalendarDay[]>;
    setForecast: () => Promise<void>;
    selectCalendar: () => CalendarDay[];
    selectCalendarDay: () => CalendarDay | undefined;
    selectYear: () => Array<CalendarDay[]>;
  };
};

export type StoreHoldingsSlice = {
  holdings: {
    id: string;
    items: Holding[];
    isNullable: boolean;
    pinned: string;
    removeHolding: () => Holding[];
    set: (holdings: Holding[]) => void;
    setHolding: (holding: Holding) => void;
    setId: (id: string) => void;
    setPinned: (id: string) => void;
    selectHoldings: () => Holding[];
    selectHolding: () => Holding | undefined;
    selectHoldingForManaging: () => Holding | undefined;
    selectId: () => string;
    selectPinned: () => string;
    setNullable: (value: boolean) => void;
  };
};

export type StoreInvestmentsSlice = {
  investments: {
    id: string;
    isSyncing: boolean;
    items: Investment[];
    removeInvestment: () => Investment[];
    set: (investments: Investment[]) => void;
    setInvestment: (investment: Investment) => void;
    setId: (id: string) => void;
    setIsSyncing: (bool: boolean) => void;
    selectInvestments: () => Investment[];
    selectInvestment: () => Investment | undefined;
    selectId: () => string;
    selectIsSyncing: () => boolean;
    sync: () => void;
  };
};

export type StoreMenuSlice = {
  menu: {
    isActive: boolean;
    select: () => boolean;
    toggle: () => void;
  };
};

export type StoreConnectionsSlice = {
  connections: {
    items: Connection[];
    id: string;
    removeConnection: () => void;
    setConnection: (connection: Connection) => void;
    setId: (item: string) => void;
    selectCanSync: () => boolean;
    selectConnected: () => string[];
    selectConnection: () => Connection | undefined;
    selectConnections: () => Connection[];
    selectId: () => string;
  };
};

export type StoreValuationsSlice = {
  valuations: {
    isSyncing: boolean;
    items: Valuation[];
    set: (valuations: Valuation[]) => void;
    setIsSyncing: (bool: boolean) => void;
    selectValuation: () => Valuation | undefined;
    selectIsSyncing: () => boolean;
    sync: () => void;
  };
};

export type StoreRootSlice = {
  root: {
    isReady: boolean;
    setReady: () => void;
    setUnready: () => void;
    selectIsReady: () => boolean;
    syncParams: (holding: string) => Promise<void>;
  };
};

export type Store = StoreBudgetsSlice & StoreConnectionsSlice & StoreDateSlice & StoreForecastsSlice & StoreHoldingsSlice & StoreInvestmentsSlice & StoreMenuSlice & StoreRootSlice & StoreValuationsSlice;

export type Toast = {
  title: string;
  body: string;
};

export type AuthLoginActionInput = {
  username: string;
  password: string;
  zone: string;
};

export type AuthLoginActionResponse = {
  isSuccess: boolean;
  message: string;
};

export type AuthOtpActionInput = {
  otp: string;
};

export type AuthOtpActionResponse = {
  isSuccess: boolean;
  isSyncStale: boolean;
  message: string;
  redirect: string;
};

export type BudgetEraseActionInput = {
  id: string;
  isPurge: boolean;
  iso?: string;
};

export type BudgetEraseActionResponse = {
  budget: Budget;
  isSuccess: boolean;
  wasPurged: boolean;
};

export enum BudgetPutActionInputApplysTo {
  None = 'none',
  All = 'all',
  This = 'this',
  Prospective = 'prospective',
  Future = 'future',
};

export type BudgetPutActionInput = {
  applysTo: BudgetPutActionInputApplysTo;
  data: {
    amount: string;
    category: string;
    end: string;
    name: string;
    schedule: string;
    start: string;
    transferee: string;
    type: string;
  };
  holding: string;
  id: string | null;
  iso: string | null;
};

export type BudgetPutActionResponse = {
  budgets: Budget[];
  isSuccess: boolean;
  message: string;
};

export type ConnectionEraseActionInput = {
  id: string;
};

export type ConnectionEraseActionResponse = {
  isSuccess: boolean;
};

export type ConnectionPutActionInput = {
  data: Connection;
  id: string | null;
};

export type ConnectionPutActionResponse = {
  connection: Connection;
  isSuccess: boolean;
  message: string;
};

export type HoldingEraseActionInput = {
  id: string;
};

export type HoldingEraseActionResponse = {
  isSuccess: boolean;
};

export type HoldingPinActionInput = {
  id: string;
};

export type HoldingPinActionResponse = {
  id: string;
  isSuccess: boolean;
};

export type HoldingPutActionInput = {
  data: {
    balance: string;
    interest: string;
    kind: string;
    limit: string;
    name: string;
    type: string;
    zillow: string;
  };
  id: string | null;
};

export type HoldingPutActionResponse = {
  holding: Holding;
  isSuccess: boolean;
  message: string;
};

export type HoldingSyncActionInput = {
  data: SyncableSelection[];
};

export type HoldingSyncActionResponse = {
  result: Holding[];
  isSuccess: boolean;
  message: string;
};

export type InvestmentEraseActionInput = {
  id: string;
};

export type InvestmentEraseActionResponse = {
  isSuccess: boolean;
};

export type InvestmentPutActionInput = {
  data: {
    name: string;
    quantity: string;
    symbol: string;
  };
  id: string | null;
  parent: string;
};

export type InvestmentPutActionResponse = {
  investment: Investment;
  isSuccess: boolean;
  message: string;
};

export type DrawerLinkData = {
  unsynced: Syncable[];
};

export type SyncableSelection = {
  balance: number;
  linked: string;
  syncable: string;
};

export type Syncable = {
  id: string;
  institution: string;
  name: string;
  official: string;
  mask: string;
  type: string;
  balance: number;
};
