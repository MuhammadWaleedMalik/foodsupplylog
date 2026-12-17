import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { db } from "@/lib/db";

// Helper to check if request is from Admin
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

export async function GET() {
  try {
    const settings = (await db.getSettings());
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Failed to load settings." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const isAuthorized = await isAdmin();
    if (!isAuthorized) {
      return NextResponse.json({ error: "Unauthorized access." }, { status: 403 });
    }

    const body = await request.json();
    const { email, phone } = body;

    if (!email || !phone) {
      return NextResponse.json({ error: "Email and phone are required." }, { status: 400 });
    }

    const updated = (await db.saveSettings({ email, phone }));
    return NextResponse.json({ message: "Website settings updated successfully.", settings: updated });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update settings." }, { status: 500 });
  }
}
