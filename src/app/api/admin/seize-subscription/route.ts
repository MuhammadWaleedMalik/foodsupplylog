import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { db } from "@/lib/db";

async function isAdmin() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if (!token) return false;

    const jwtSecret = process.env.JWT_SECRET || "super_secret_food_supply_log_key_12345";
    const decoded: any = jwt.verify(token, jwtSecret);
    return decoded.role === "admin";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const authorized = await isAdmin();
    if (!authorized) {
      return NextResponse.json({ error: "Unauthorized access." }, { status: 403 });
    }

    const body = await request.json();
    const { email, action } = body; // action can be 'seize' or 'restore'

    if (!email || !action) {
      return NextResponse.json(
        { error: "Email and action (seize/restore) are required." },
        { status: 400 }
      );
    }

    const user = (await db.getUserByEmail(email));
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    if (!user.subscription || !user.subscription.plan) {
      return NextResponse.json({ error: "User has no active subscription to toggle." }, { status: 400 });
    }

    if (action === "seize") {
      user.subscription.active = false;
    } else if (action === "restore") {
      user.subscription.active = true;
    } else {
      return NextResponse.json({ error: "Invalid action. Must be seize or restore." }, { status: 400 });
    }

    (await db.saveUser(user));

    return NextResponse.json({
      message: `Subscription successfully ${action}d.`,
      subscription: user.subscription,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to toggle subscription." }, { status: 500 });
  }
}
