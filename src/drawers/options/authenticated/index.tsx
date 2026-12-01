'use client';

import {
  Browse,
  Connect,
  Exit,
  Policies,
} from '../components';
import Wrapper from '../wrapper';

import { useModel } from './model';

export default function Authenticated() {
  const { canSync } = useModel();

  return (
    <Wrapper>
      <Browse />
      <Exit />
      {!canSync && <Connect />}
      <Policies />
    </Wrapper>
  );
};
