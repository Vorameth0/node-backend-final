import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getClientPromise } from "@/lib/mongodb";
import { signJwt } from "@/lib/auth";

export async function POST(req) {
  const body = await req.json();

  const client = await getClientPromise();
  const db = client.db("library");

  const user = await db.collection("users").findOne({
    email: body.email
  });

  if (!user) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const ok = await bcrypt.compare(body.password, user.password);

  if (!ok) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const token = signJwt({
    userId: user._id,
    role: user.role,
    email: user.email
  });

  return NextResponse.json({
    token,
    role: user.role
  });
}