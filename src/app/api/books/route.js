import { NextResponse } from "next/server";
import { getClientPromise } from "@/lib/mongodb";
import { requireAuth } from "@/lib/auth";

export async function GET(req) {

  const user = requireAuth(req);
  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const client = await getClientPromise();
  const db = client.db("library");

  const { searchParams } = new URL(req.url);

  const title = searchParams.get("title");
  const author = searchParams.get("author");

  let filter = {};

  if (user.role !== "ADMIN") {
    filter.status = { $ne: "DELETED" };
  }

  if (title) {
    filter.title = { $regex: title, $options: "i" };
  }

  if (author) {
    filter.author = { $regex: author, $options: "i" };
  }

  const books = await db.collection("books").find(filter).toArray();

  return NextResponse.json(books);
}

export async function POST(req) {

  const user = requireAuth(req);

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  if (user.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const body = await req.json();

  const client = await getClientPromise();
  const db = client.db("library");

  const result = await db.collection("books").insertOne({
    title: body.title,
    author: body.author,
    quantity: body.quantity,
    location: body.location,
    status: "ACTIVE",
    createdAt: new Date()
  });

  return NextResponse.json({
    id: result.insertedId
  });
}