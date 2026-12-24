import {
  Connect,
  Exit,
  Policies,
  Theme,
} from '../components';
import Wrapper from '../wrapper';

export default function Authenticated() {
  return (
    <Wrapper>
      <Theme />
      <Connect />
      <Policies />
      <Exit />
    </Wrapper>
  );
};
