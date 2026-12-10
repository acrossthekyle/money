import {
  Browse,
  Connect,
  Exit,
  Policies,
} from '../components';
import Wrapper from '../wrapper';

export default function Authenticated() {
  return (
    <Wrapper>
      <Browse />
      <Exit />
      <Connect />
      <Policies />
    </Wrapper>
  );
};
