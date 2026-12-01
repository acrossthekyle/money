'use client';

import tw from '@/styles';

import {
  Disconnect,
  Sync,
} from '../components';
import Wrapper from '../wrapper';

import { useModel } from './model';

export default function Authenticated() {
  const { canSync, handleOnToggle, isExpanded } = useModel();

  return (
    <Wrapper>
      {canSync && (
        <>
          <button
            className={styles.toggle}
            onClick={handleOnToggle}
            type="button"
          >
            <span className={styles.line} />
            <span className={styles.label}>
              {isExpanded ? 'Hide advanced options' : 'View advanced options'}
            </span>
            <span className={styles.line} />
          </button>
          {isExpanded && (
            <>
              <Sync />
              <Disconnect />
            </>
          )}
        </>
      )}
    </Wrapper>
  );
};

const styles = tw({
  toggle: `
    relative
    flex items-center gap-4
    w-full
    text-sm !text-center
  `,
  line: `
    w-full
    h-px
    bg-(--foreground)/32.5
  `,
  label: `
    w-full
    whitespace-nowrap
  `,
});
