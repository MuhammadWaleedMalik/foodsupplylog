import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { db } from "@/lib/db";

// Helper to get logged-in user
async function getCurrentUserEmail() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if (!token) return null;

    const jwtSecret = process.env.JWT_SECRET || "super_secret_food_supply_log_key_12345";
    const decoded: any = jwt.verify(token, jwtSecret);
    return decoded.role === "user" ? decoded.email : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const email = await getCurrentUserEmail();
    if (!email) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await request.json();
    const { plan, cardholder, cardNumber, expiry, cvc } = body;

    if (!plan || !cardholder || !cardNumber || !expiry || !cvc) {
      return NextResponse.json(
        { error: "Plan, cardholder name, card number, expiry, and cvc are required." },
        { status: 400 }
      );
    }

    if (!["Basic", "Standard", "Premium"].includes(plan)) {
      return NextResponse.json({ error: "Invalid plan selected." }, { status: 400 });
    }

    // Fetch user
    const user = db.getUserByEmail(email);
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    // Update user subscription
    user.subscription = {
      plan,
      active: true,
      cardInfo: {
        cardholder,
        cardNumber: cardNumber.replace(/\d(?=\d{4})/g, "*"), // Mask for privacy
        expiry,
        cvc: "***", // Mask for privacy
      },
    };

    db.saveUser(user);

    return NextResponse.json({
      message: `Successfully subscribed to ${plan} Plan.`,
      subscription: user.subscription,
    });
  } catch (error) {
    console.error("Subscription update error:", error);
    return NextResponse.json({ error: "Failed to update subscription." }, { status: 500 });
  }
}
