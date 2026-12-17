import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL || "admin@gmail.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin@123456";
    const jwtSecret = process.env.JWT_SECRET || "super_secret_food_supply_log_key_12345";

    let payload: any = null;

    // 1. Check if Admin
    if (email.toLowerCase() === adminEmail.toLowerCase() && password === adminPassword) {
      payload = {
        id: "admin-id",
        name: "Main Admin",
        email: adminEmail,
        role: "admin",
      };
    } else {
      // 2. Check JSON DB
      const user = (await db.getUserByEmail(email));
      if (!user) {
        return NextResponse.json(
          { error: "Invalid email or password." },
          { status: 401 }
        );
      }

      // Check password
      const isPasswordMatch = bcrypt.compareSync(password, user.passwordHash);
      if (!isPasswordMatch) {
        return NextResponse.json(
          { error: "Invalid email or password." },
          { status: 401 }
        );
      }

      payload = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };
    }

    // Sign JWT
    const token = jwt.sign(payload, jwtSecret, { expiresIn: "1d" });

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set({
      name: "auth_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });

    return NextResponse.json({
      message: "Login successful.",
      user: {
        id: payload.id,
        name: payload.name,
        email: payload.email,
        role: payload.role,
      },
    });
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error during login." },
      { status: 500 }
    );
  }
}
