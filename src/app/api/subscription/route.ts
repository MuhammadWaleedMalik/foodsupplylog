import { NextResponse } from 'next/server';
import { checkoutError, demoPlan, invalidPlan, plans, signIn } from '@/lib/demo-checkout';
import { db } from '@/lib/db';

import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

async function session(cookieName: string) {
  const token = (await cookies()).get(cookieName)?.value;
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return null;
  try {
    const claims = jwt.verify(token, secret, { algorithms: ['HS256'] });
    return typeof claims === 'string' ? null : claims;
  } catch {
    return null;
  }
}


export async function POST(request: Request) {
  try {
    const plan = await demoPlan(request);
    if (!plan) return invalidPlan();
    const claims = await session('auth_token');
    if (!claims || claims.role !== 'user' || typeof claims.email !== 'string') return signIn();
    const user = await db.getUserByEmail(claims.email);
    if (!user || user.role !== 'user' || (user.subscription.plan && !user.subscription.active)) return signIn();
    user.subscription = { plan: plans[plan], active: true };
    user.demoCheckout = true;
    await db.saveUser(user);
    return NextResponse.json({ demo: true, plan: plans[plan], subscription: user.subscription });
  } catch {
    return checkoutError();
  }
}
