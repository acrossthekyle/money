import { db } from '@/db';
import {
  Budget,
  Holding,
  Investment,
  Menu,
  OptionsAuthenticated,
  OptionsPublic,
  Policies,
  SyncAssign,
  SyncConnections,
  SyncLink,
  SyncManage,
  SyncRefresh,
  SyncStale,
  SyncType,
  Transactions,
} from '@/drawers';
import { Main } from '@/layout';
import StoreProvider from '@/store';

export default async function Layout({ children }: React.PropsWithChildren) {
  const { budgets } = await db.tables.budgets();
  const { connections } = await db.tables.connections();
  const { holdings } = await db.tables.holdings();
  const { investments } = await db.tables.investments();
  const { pinned, zone } = await db.tables.settings();

  return (
    <StoreProvider
      data={{
        budgets,
        connections: process.env.PLAID_ENABLED === 'true' ? connections : [],
        holdings,
        investments,
        pinned,
        zone,
      }}
    >
      <Main>
        {children}
      </Main>
      <Menu />
      {process.env.PLAID_ENABLED === 'true' ? (
        <OptionsAuthenticated />
      ) : (
        <OptionsPublic />
      )}
      <Budget />
      <Holding />
      <Investment />
      <Transactions />
      {process.env.PLAID_ENABLED === 'true' && (
        <>
          <SyncAssign />
          <SyncConnections />
          <SyncLink />
          <SyncManage />
          <SyncRefresh />
          <SyncStale />
          <SyncType />
          <Policies />
        </>
      )}
    </StoreProvider>
  );
}
