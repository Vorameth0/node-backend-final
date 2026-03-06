import { NextResponse } from "next/server";
import { getClientPromise } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { requireAuth } from "@/lib/auth";

export async function POST(req) {
  const user = requireAuth(req);

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const body = await req.json();

  const client = await getClientPromise();
  const db = client.db("library");

  const book = await db.collection("books").findOne({
    _id: new ObjectId(body.bookId)
  });

  if (!book || book.status === "DELETED") {
    return NextResponse.json(
      { error: "Book not available" },
      { status: 400 }
    );
  }

  const request = {
    bookId: new ObjectId(body.bookId),
    userId: user.userId,
    targetDate: body.targetDate || null,
    requestStatus: "INIT",
    createdAt: new Date()
  };

  const result = await db.collection("borrow_requests").insertOne(request);

  return NextResponse.json({
    id: result.insertedId,
    requestStatus: "INIT"
  });
}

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

  const requests = await db
    .collection("borrow_requests")
    .find({})
    .toArray();

  return NextResponse.json(requests);
}