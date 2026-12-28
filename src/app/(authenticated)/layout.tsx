import { db } from '@/db';
import {
  Budget,
  ConnectionsAssign,
  ConnectionsInvestments,
  ConnectionsLink,
  ConnectionsList,
  ConnectionsManage,
  ConnectionsRefresh,
  ConnectionsStale,
  ConnectionsType,
  ConnectionsValuations,
  Holding,
  Investment,
  OptionsAuthenticated,
  OptionsPublic,
  Policies,
  Portfolio,
  Transactions,
} from '@/drawers';
import { Aside, Header, Main } from '@/layout';
import StoreProvider from '@/store';

export default async function Layout({ children }: React.PropsWithChildren) {
  const { budgets } = await db.tables.budgets();
  const { connections } = await db.tables.connections();
  const { holdings } = await db.tables.holdings();
  const { investments } = await db.tables.investments();
  const { pinned, zone } = await db.tables.settings();
  const { valuations } = await db.tables.valuations();

  return (
    <StoreProvider
      data={{
        budgets,
        connections: process.env.PLAID_ENABLED === 'true' ? connections : [],
        holdings,
        investments,
        pinned,
        valuations,
        zone,
      }}
    >
      <Header />
      <Aside />
      <Main>
        {children}
      </Main>
      <Portfolio />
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
          <ConnectionsAssign />
          <ConnectionsList />
          <ConnectionsLink />
          <ConnectionsManage />
          <ConnectionsRefresh />
          <ConnectionsStale />
          <ConnectionsType />
          <ConnectionsInvestments />
          <ConnectionsValuations />
          <Policies />
        </>
      )}
    </StoreProvider>
  );
}
