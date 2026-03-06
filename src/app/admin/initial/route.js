import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getClientPromise } from "@/lib/mongodb";

export async function POST() {
  const client = await getClientPromise();
  const db = client.db("library");

  const users = [
    {
      email: "admin@test.com",
      password: "admin123",
      role: "ADMIN"
    },
    {
      email: "user@test.com",
      password: "user123",
      role: "USER"
    }
  ];

  for (const u of users) {
    const exist = await db.collection("users").findOne({ email: u.email });

    if (!exist) {
      const hash = await bcrypt.hash(u.password, 10);

      await db.collection("users").insertOne({
        email: u.email,
        password: hash,
        role: u.role,
        createdAt: new Date()
      });
    }
  }

  return NextResponse.json({ message: "Users created" });
}