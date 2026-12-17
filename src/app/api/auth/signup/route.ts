import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db, User } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, fullName, description, experience, age } = body;

    // Validation
    if (!name || !email || !password || !fullName || description === undefined || experience === undefined || age === undefined) {
      return NextResponse.json(
        { error: "All fields (name, email, password, fullName, description, experience, age) are required." },
        { status: 400 }
      );
    }

    // Check if user is admin email
    const adminEmail = process.env.ADMIN_EMAIL || "admin@gmail.com";
    if (email.toLowerCase() === adminEmail.toLowerCase()) {
      return NextResponse.json(
        { error: "Email is reserved for administration." },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = (await db.getUserByEmail(email));
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists." },
        { status: 400 }
      );
    }

    // Hash the password
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    // Create user object
    const newUser: User = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2),
      name,
      email: email.toLowerCase(),
      passwordHash,
      fullName,
      description,
      experience: Number(experience),
      age: Number(age),
      role: "user",
      subscription: {
        plan: null,
        active: false,
      },
    };

    // Save user to JSON DB
    (await db.saveUser(newUser));

    return NextResponse.json(
      { message: "Registration successful. You can now log in.", userId: newUser.id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error during registration." },
      { status: 500 }
    );
  }
}
