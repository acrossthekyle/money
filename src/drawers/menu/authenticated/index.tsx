'use client';

import {
  Disconnect,
  Sync,
} from '../components';
import Wrapper from '../wrapper';

import { useModel } from './model';

export default function Authenticated() {
  const { canSync } = useModel();

  return (
    <Wrapper>
      {canSync && (
        <>
          <Sync />
          <Disconnect />
        </>
      )}
    </Wrapper>
  );
};
