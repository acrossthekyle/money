import { db } from '@/db';
import {
  Budget,
  Holding,
  Link,
  MenuAuthenticated,
  MenuPublic,
  OptionsAuthenticated,
  OptionsPublic,
  Policies,
  Sync,
  Transactions,
} from '@/drawers';
import { Main } from '@/layout';
import StoreProvider from '@/store';
import { dateable } from '@/utils';

export default async function Layout({ children }: React.PropsWithChildren) {
  const { budgets } = await db.tables.budgets();
  const { holdings } = await db.tables.holdings();
  const { pinned, token, zone } = await db.tables.settings();

  return (
    <StoreProvider
      data={{
        budgets,
        canSync: process.env.PLAID_ENABLED === 'true' ? !!token : false,
        date: dateable(zone),
        holdings,
        pinned,
        zone,
      }}
    >
      <Main>
        {children}
      </Main>
      {process.env.PLAID_ENABLED === 'true' ? (
        <>
          <MenuAuthenticated />
          <OptionsAuthenticated />
        </>
      ) : (
        <>
          <MenuPublic />
          <OptionsPublic />
        </>
      )}
      <Budget />
      <Holding />
      <Transactions />
      {process.env.PLAID_ENABLED === 'true' && (
        <>
          <Sync />
          <Link />
          <Policies />
        </>
      )}
    </StoreProvider>
  );
}
