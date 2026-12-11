'use client';

import Input from 'react-currency-input-field';

import tw, { cs } from '@/styles';

type Props = {
  id?: string;
  isDisabled?: boolean;
  onChange: (value: string) => void;
  value: string;
};

export default function Quantity({
  id = 'quantity',
  isDisabled,
  onChange,
  value,
}: Props) {
  const handleOnChange = (value?: string) => {
    onChange(value || '');
  };

  return (
    <div className={cs(styles.container, isDisabled && styles.disabled)}>
      <Input
        allowNegativeValue={false}
        className={styles.input}
        disabled={isDisabled}
        id={id}
        name="quantity"
        placeholder="0"
        decimalsLimit={2}
        decimalScale={2}
        inputMode="decimal"
        onValueChange={handleOnChange}
        value={value.replace(/-/g, '')}
      />
    </div>
  );
};

const styles = tw({
  container: `
    relative
  `,
  disabled: `
    opacity-50
  `,
  input: `
    appearance-none
    relative
    w-full
    py-1.5 px-3
    bg-(--foreground)/5.5
    border border-(--foreground)/10.5
    outline-3 outline-transparent
    rounded-lg

    motion-safe:duration-300

    focus:border-(--foreground)/62.5
    focus:outline-(--foreground)/32.5

    lg:text-sm
  `,
});
