import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    const jwtSecret = process.env.JWT_SECRET || "super_secret_food_supply_log_key_12345";
    let decoded: any;

    try {
      decoded = jwt.verify(token, jwtSecret);
    } catch (err) {
      // Token expired or invalid
      return NextResponse.json({ user: null });
    }

    if (decoded.role === "admin") {
      return NextResponse.json({
        user: {
          id: "admin-id",
          name: "Main Admin",
          email: decoded.email,
          role: "admin",
        },
      });
    }

    // Load fresh data from DB
    const user = (await db.getUserByEmail(decoded.email));
    if (!user) {
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        description: user.description,
        experience: user.experience,
        age: user.age,
        role: user.role,
        subscription: user.subscription,
      },
    });
  } catch (error) {
    console.error("Profile API error:", error);
    return NextResponse.json({ error: "Failed to fetch profile." }, { status: 500 });
  }
}
