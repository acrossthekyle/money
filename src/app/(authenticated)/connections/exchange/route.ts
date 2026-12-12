import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

import { db } from '@/db';

import { client } from '../client';

export async function POST(request: Request) {
  try {
    if (process.env.PLAID_ENABLED === 'false') {
      return NextResponse.json({}, {
        status: 401,
      });
    }

    const { token } = await request.json();

    const exchange = await client.itemPublicTokenExchange({
      public_token: token,
    });

    const { access_token } = exchange.data;

    const item = await client.itemGet({ access_token });

    const connection = {
      holdings: [],
      id: uuidv4(),
      institution: item.data.item.institution_id || 'unknown',
      name: item.data.item.institution_name || 'Unknown',
      token: access_token,
      type: '',
      updated: '',
    };

    await db.write('connections', connection);

    return NextResponse.json(connection);
  } catch {
    return NextResponse.json({}, {
      status: 500,
    });
  };
};
