import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET || "vw-luxury-admin-secret-key-2024";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const users = await db.select().from(adminUsers).where(eq(adminUsers.username, username));

    if (users.length === 0) {
      // Auto-create default admin on first login attempt
      if (username === "admin" && password === "VWAdmin2024!") {
        const hash = await bcrypt.hash(password, 10);
        await db.insert(adminUsers).values({ username: "admin", passwordHash: hash, role: "admin" });
        const token = jwt.sign({ username: "admin", role: "admin" }, JWT_SECRET, { expiresIn: "24h" });
        return NextResponse.json({ token, username: "admin" });
      }
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const user = users[0];
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

    const token = jwt.sign({ username: user.username, role: user.role }, JWT_SECRET, { expiresIn: "24h" });
    return NextResponse.json({ token, username: user.username });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
