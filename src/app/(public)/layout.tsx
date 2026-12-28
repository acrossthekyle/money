import { Privacy } from '@/drawers';
import { Main } from '@/layout';

export default function Layout({ children }: React.PropsWithChildren) {
  return (
    <>
      <Main>
        {children}
      </Main>
      <Privacy />
    </>
  );
}
