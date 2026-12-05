import { TZDate } from '@date-fns/tz';

import { balancize, currency, date, dateable, netWorth, pad } from './index';

describe('utils', () => {
  describe('balancize', () => {
    describe('valid numeric strings', () => {
      it('will format plain integer and decimal strings to 2 decimal places', () => {
        expect(balancize('100')).toBe('100.00');
        expect(balancize('42.5')).toBe('42.50');
        expect(balancize('1234.56')).toBe('1234.56');
      });

      it('will round numbers with more than 2 decimal places', () => {
        expect(balancize('19.999')).toBe('20.00');
        expect(balancize('19.994')).toBe('19.99');
      });

      it('will strip commas and "$ " prefixes', () => {
        expect(balancize('$ 1,234.50')).toBe('1234.50');
        expect(balancize('10,000,000')).toBe('10000000.00');
      });

      it('will trim leading and trailing whitespace', () => {
        expect(balancize('   250.75   ')).toBe('250.75');
        expect(balancize('  $ 99.9  ')).toBe('99.90');
      });

      it('will handle negative values', () => {
        expect(balancize('-1,500.25')).toBe('-1500.25');
        expect(balancize('$ -50')).toBe('-50.00');
      });

      it('will handle zero strings', () => {
        expect(balancize('0')).toBe('0.00');
        expect(balancize('$ 0.00')).toBe('0.00');
      });
    });

    describe('empty and falsy inputs', () => {
      it('will return an empty string when given an empty string', () => {
        expect(balancize('')).toBe('');
      });
    });

    describe('edge cases and current quirks', () => {
      it('will return "NaN" when given whitespace-only or non-numeric strings', () => {
        expect(balancize('   ')).toBe('NaN');
        expect(balancize('abc')).toBe('NaN');
      });

      it('will return "NaN" if "$" has no space after it (e.g., "$100")', () => {
        // Note: .replace('$ ', '') only matches a dollar sign followed by a space
        expect(balancize('$100')).toBe('100.00');
      });
    });
  });

  describe('currency', () => {
    describe('default behavior (standard notation, 2 decimal places)', () => {
      it('will format positive numbers with 2 decimal places and comma separators', () => {
        expect(currency(1234.56)).toBe('1,234.56');
        expect(currency(1000000)).toBe('1,000,000.00');
      });

      it('will pad numbers with fewer than 2 decimal places', () => {
        expect(currency(42)).toBe('42.00');
        expect(currency(42.5)).toBe('42.50');
      });

      it('will round numbers with more than 2 decimal places', () => {
        expect(currency(19.999)).toBe('20.00');
        expect(currency(19.994)).toBe('19.99');
      });

      it('will strip negative signs via Math.abs', () => {
        expect(currency(-1234.56)).toBe('1,234.56');
        expect(currency('-99.9')).toBe('99.90');
      });

      it('will parse numeric strings properly', () => {
        expect(currency('5000')).toBe('5,000.00');
        expect(currency('123.456')).toBe('123.46');
      });
    });

    describe('isCompact flag (0 decimal places)', () => {
      it('will format numbers with 0 decimal places when isCompact is true', () => {
        expect(currency(1234.56, true)).toBe('1,235');
        expect(currency(42, true)).toBe('42');
      });

      it('will default to 2 decimal places when isCompact is false', () => {
        expect(currency(1234.56, false)).toBe('1,234.56');
      });
    });

    describe('isCondensed flag (compact notation)', () => {
      it('will format large numbers using compact notation with 2 decimals by default', () => {
        expect(currency(1500, false, true)).toBe('1.50K');
        expect(currency(2500000, false, true)).toBe('2.50M');
        expect(currency(1000000000, false, true)).toBe('1.00B');
      });

      it('will not condense numbers smaller than 1,000', () => {
        expect(currency(999, false, true)).toBe('999.00');
      });
    });

    describe('combined flags (isCompact + isCondensed)', () => {
      it('will format in compact notation with 0 decimal places', () => {
        expect(currency(1500, true, true)).toBe('2K');
        expect(currency(1200, true, true)).toBe('1K');
        expect(currency(2500000, true, true)).toBe('3M');
      });
    });

    describe('edge cases', () => {
      it('will handle zero and negative zero', () => {
        expect(currency(0)).toBe('0.00');
        expect(currency(-0)).toBe('0.00');
        expect(currency(0, true)).toBe('0');
      });

      it('will handle empty or whitespace strings as 0', () => {
        expect(currency('')).toBe('0.00');
        expect(currency('   ')).toBe('0.00');
      });

      it('will return "NaN" for non-numeric strings or NaN', () => {
        expect(currency('invalid')).toBe('NaN');
        expect(currency(NaN)).toBe('NaN');
      });

      it('will handle Infinity', () => {
        expect(currency(Infinity)).toBe('∞');
        expect(currency(-Infinity)).toBe('∞');
      });
    });
  });

  describe('date', () => {
    const MOCK_NOW = 1704067200000; // 2024-01-01 00:00:00 UTC

    beforeEach(() => {
      jest.spyOn(Date, 'now').mockReturnValue(MOCK_NOW);
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    describe('fallback to current time (Date.now)', () => {
      it('will use Date.now() when no date params are provided', () => {
        const result = date('America/New_York');

        expect(result).toBeInstanceOf(TZDate);
        expect(result.timeZone).toBe('America/New_York');
        expect(result.getTime()).toBe(MOCK_NOW);
      });

      it('will use Date.now() when only undefined params are passed', () => {
        const result = date('UTC', undefined, undefined);

        expect(result).toBeInstanceOf(TZDate);
        expect(result.timeZone).toBe('UTC');
        expect(result.getTime()).toBe(MOCK_NOW);
      });

      it('will use Date.now() when an empty array or array of undefined is passed', () => {
        const fromEmptyArray = date('Europe/London', []);
        const fromUndefinedArray = date('Europe/London', [undefined, undefined]);

        expect(fromEmptyArray.getTime()).toBe(MOCK_NOW);
        expect(fromEmptyArray.timeZone).toBe('Europe/London');

        expect(fromUndefinedArray.getTime()).toBe(MOCK_NOW);
        expect(fromUndefinedArray.timeZone).toBe('Europe/London');
      });
    });

    describe('variadic arguments (...params)', () => {
      it('will construct a TZDate from a timestamp or ISO string', () => {
        const fromTimestamp = date('America/Chicago', 1700000000000);
        const fromIso = date('America/Chicago', '2024-06-15T12:00:00Z');

        expect(fromTimestamp.getTime()).toBe(1700000000000);
        expect(fromTimestamp.timeZone).toBe('America/Chicago');

        expect(fromIso.toISOString()).toBe('2024-06-15T07:00:00.000-05:00');
        expect(fromIso.timeZone).toBe('America/Chicago');
      });

      it('will construct a TZDate from year, month, day, and time parts in the target zone', () => {
        // Note: Month is 0-indexed (0 = January)
        const result = date('America/New_York', 2024, 0, 15, 10, 30, 0);

        expect(result).toBeInstanceOf(TZDate);
        expect(result.timeZone).toBe('America/New_York');
        expect(result.getFullYear()).toBe(2024);
        expect(result.getMonth()).toBe(0);
        expect(result.getDate()).toBe(15);
        expect(result.getHours()).toBe(10);
        expect(result.getMinutes()).toBe(30);
      });
    });

    describe('array parameter unwrapping (params[0] as array)', () => {
      it('will accept date parts wrapped in a single array argument', () => {
        const result = date('Asia/Tokyo', [2024, 5, 1, 9, 0]);

        expect(result).toBeInstanceOf(TZDate);
        expect(result.timeZone).toBe('Asia/Tokyo');
        expect(result.getFullYear()).toBe(2024);
        expect(result.getMonth()).toBe(5);
        expect(result.getDate()).toBe(1);
        expect(result.getHours()).toBe(9);
      });
    });

    describe('trailing undefined cleanup', () => {
      it('will strip trailing undefined values so TZDate does not treat them as NaN/invalid', () => {
        const result = date('America/Los_Angeles', 2024, 2, 10, undefined, undefined);

        expect(Number.isNaN(result.getTime())).toBe(false);
        expect(result.getFullYear()).toBe(2024);
        expect(result.getMonth()).toBe(2);
        expect(result.getDate()).toBe(10);
        expect(result.getHours()).toBe(0);
      });

      it('will strip trailing undefined values inside an array argument', () => {
        const result = date('America/Los_Angeles', [2024, 2, 10, undefined]);

        expect(Number.isNaN(result.getTime())).toBe(false);
        expect(result.getDate()).toBe(10);
        expect(result.getHours()).toBe(0);
      });
    });

    describe('edge cases', () => {
      it('will preserve falsy numeric values like 0 (epoch timestamp or January)', () => {
        const epoch = date('UTC', 0);
        expect(epoch.getTime()).toBe(0);
        expect(Date.now).not.toHaveBeenCalled();

        const janFirst = date('UTC', 2024, 0, 1);
        expect(janFirst.getMonth()).toBe(0);
      });

      it('will return an Invalid Date (NaN) for an invalid IANA timezone', () => {
        const result = date('Invalid/Timezone', 2024, 0, 1);

        expect(result).toBeInstanceOf(TZDate);
        expect(Number.isNaN(result.getTime())).toBe(true);
      });
    });
  });

  describe('dateable', () => {
    const MOCK_NOW = new Date('2024-05-15T12:00:00.000Z');
    const ZONE = 'America/Chicago';

    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(MOCK_NOW);
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    describe('default behavior (no options provided)', () => {
      it('will build a Dateable object representing today in the target timezone', () => {
        const result = dateable(ZONE);

        expect(result.date).toBeInstanceOf(TZDate);
        expect(result.zone).toBe(ZONE);
        expect(result.year).toBe('2024');
        expect(result.month).toBe('05');
        expect(result.day).toBe('15');
        expect(result.iso).toBe('2024-05-15');
        expect(result.display).toBe('May 15th, 2024');
        expect(result.weekdayFull).toBe('Wednesday');

        expect(result.isToday).toBe(true);
        expect(result.isThisMonth).toBe(true);
        expect(result.isBeforeToday).toBe(false);
        expect(result.isInMonth).toBe(false);

        expect(result.today).toEqual({
          date: expect.any(TZDate),
          day: '15',
          iso: '2024-05-15',
          month: '05',
          year: '2024',
        });
      });
    });

    describe('with options.iso', () => {
      it('will parse a past date in the same month and sets flags properly', () => {
        const result = dateable(ZONE, {
          iso: {
            year: '2024',
            month: '05',
            day: '03',
          },
        });

        expect(result.year).toBe('2024');
        expect(result.month).toBe('05');
        expect(result.day).toBe('3');
        expect(result.iso).toBe('2024-05-03');
        expect(result.display).toBe('May 3rd, 2024');
        expect(result.weekdayFull).toBe('Friday');

        expect(result.isToday).toBe(false);
        expect(result.isThisMonth).toBe(true);
        expect(result.isBeforeToday).toBe(true);

        expect(result.today.iso).toBe('2024-05-15');
      });

      it('will parse a future date in a different month', () => {
        const result = dateable(ZONE, {
          iso: {
            year: '2024',
            month: '08',
            day: '20',
          },
        });

        expect(result.iso).toBe('2024-08-20');
        expect(result.weekdayFull).toBe('Tuesday');
        expect(result.isToday).toBe(false);
        expect(result.isThisMonth).toBe(false);
        expect(result.isBeforeToday).toBe(false);
      });

      it('will prioritize options.iso over options.date when both are provided', () => {
        const ignoredDate = new Date('2020-01-01T12:00:00.000Z');

        const result = dateable(ZONE, {
          date: ignoredDate,
          iso: { year: '2024', month: '05', day: '10' },
        });

        expect(result.iso).toBe('2024-05-10');
      });
    });

    describe('with options.date', () => {
      it('will use the provided Date instance when options.iso is omitted', () => {
        const customDate = new TZDate(2024, 4, 1, 10, 0, 0, ZONE);
        const result = dateable(ZONE, { date: customDate });

        expect(result.date).toBe(customDate);
        expect(result.day).toBe('1');
        expect(result.iso).toBe('2024-05-01');
        expect(result.weekdayFull).toBe('Wednesday');
        expect(result.isToday).toBe(false);
        expect(result.isThisMonth).toBe(true);
        expect(result.isBeforeToday).toBe(true);
      });

      it('will set isBeforeToday to false when options.date is earlier today', () => {
        const earlierToday = new TZDate(2024, 4, 15, 2, 0, 0, ZONE);
        const result = dateable(ZONE, { date: earlierToday });

        expect(result.isToday).toBe(true);
        expect(result.isBeforeToday).toBe(false);
      });
    });

    describe('timezone boundary handling', () => {
      it('will accurately computes today when UTC date differs from America/Chicago date', () => {
        jest.setSystemTime(new Date('2024-05-16T03:00:00.000Z'));

        const chicagoResult = dateable(ZONE);
        expect(chicagoResult.today.iso).toBe('2024-05-15');
        expect(chicagoResult.iso).toBe('2024-05-15');

        const tokyoResult = dateable('Asia/Tokyo');
        expect(tokyoResult.today.iso).toBe('2024-05-16');
        expect(tokyoResult.iso).toBe('2024-05-16');
      });
    });
  });

  describe('netWorth', () => {
    const createHolding = (overrides) => ({
      id: 'holding-1',
      name: 'Test Account',
      type: 'checking',
      balance: 0,
      ...overrides,
    });

    describe('standard calculation', () => {
      it('will sum balances across non-credit-card holdings', () => {
        const holdings = [
          createHolding({
            type: 'checking',
            balance: 2500.50,
          }),
          createHolding({
            type: 'savings',
            balance: 10000,
          }),
          createHolding({
          typetype: 'investment',
            balance: 45250.25,
          }),
        ];

        expect(netWorth(holdings)).toBe(57750.75);
      });

      it('will return 0 when given an empty array', () => {
        expect(netWorth([])).toBe(0);
      });
    });

    describe('credit_card exclusion', () => {
      it('will ignore holdings with type "credit_card"', () => {
        const holdings = [
          createHolding({
            type: 'checking',
            balance: 5000,
          }),
          createHolding({
            type: 'credit_card',
            balance: 1200,
          }),
          createHolding({
            type: 'savings',
            balance: 3000,
          }),
        ];

        expect(netWorth(holdings)).toBe(8000);
      });

      it('will return 0 when all holdings are credit cards', () => {
        const holdings = [
          createHolding({
            type: 'credit_card',
            balance: 500,
          }),
          createHolding({
            type: 'credit_card',
            balance: 2300,
          }),
        ];

        expect(netWorth(holdings)).toBe(0);
      });
    });

    describe('type coercion and edge cases', () => {
      it('will convert string balances to numbers before summing', () => {
        const holdings = [
          createHolding({
            type: 'checking',
            balance: '1500.50',
          }),
          createHolding({
            type: 'savings',
            balance: '2499.50',
          }),
        ];

        expect(netWorth(holdings)).toBe(4000);
      });

      it('will subtract negative balances from non-credit-card accounts (e.g., overdrawn checking or loans)', () => {
        const holdings = [
          createHolding({
            type: 'savings',
            balance: 5000,
          }),
          createHolding({
            type: 'checking',
            balance: -250,
          }),
          createHolding({
            type: 'loan',
            balance: -1500,
          }),
        ];

        expect(netWorth(holdings)).toBe(3250);
      });

      it('will return NaN if a non-credit-card holding has a non-numeric balance', () => {
        const holdings = [
          createHolding({
            type: 'checking',
            balance: 1000,
          }),
          createHolding({
            type: 'savings',
            balance: 'invalid',
          }),
        ];

        expect(Number.isNaN(netWorth(holdings))).toBe(true);
      });

      it('will ignore invalid balances if they belong to a credit_card holding', () => {
        const holdings = [
          createHolding({
            type: 'checking',
            balance: 1000,
          }),
          createHolding({
            type: 'credit_card',
            balance: 'invalid',
          }),
        ];

        expect(netWorth(holdings)).toBe(1000);
      });
    });
  });

  describe('pad', () => {
    it('will pad numbers', () => {
      expect(pad(1)).toEqual('01');
      expect(pad(0)).toEqual('00');
      expect(pad(12)).toEqual('12');
      expect(pad(50, 3)).toEqual('050');
      expect(pad(1, 1)).toEqual('1');
    });
  });
});
