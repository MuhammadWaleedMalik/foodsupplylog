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

export async function GET() {
  try {
    const authorized = await isAdmin();
    if (!authorized) {
      return NextResponse.json({ error: "Unauthorized access." }, { status: 403 });
    }

    const users = (await db.getUsers()).map((u) => {
      const { passwordHash, ...safeUser } = u;
      return safeUser;
    });

    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json({ error: "Failed to load users." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const authorized = await isAdmin();
    if (!authorized) {
      return NextResponse.json({ error: "Unauthorized access." }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ error: "Email parameter is required." }, { status: 400 });
    }

    const success = (await db.deleteUserByEmail(email));
    if (!success) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "User deleted successfully." });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete user." }, { status: 500 });
  }
}
