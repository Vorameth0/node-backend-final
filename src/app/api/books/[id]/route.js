import { NextResponse } from "next/server";
import { getClientPromise } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { requireAuth } from "@/lib/auth";

export async function GET(req, context) {
  const user = requireAuth(req);

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const params = await context.params;

    const client = await getClientPromise();
    const db = client.db("library");

    const book = await db.collection("books").findOne({
      _id: new ObjectId(params.id)
    });

    if (!book) {
      return NextResponse.json(
        { error: "Not found" },
        { status: 404 }
      );
    }

    if (user.role !== "ADMIN" && book.status === "DELETED") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    return NextResponse.json(book);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }
}

export async function PATCH(req, context) {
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

  try {
    const params = await context.params;
    const body = await req.json();

    const client = await getClientPromise();
    const db = client.db("library");

    await db.collection("books").updateOne(
      { _id: new ObjectId(params.id) },
      { $set: body }
    );

    return NextResponse.json({
      message: "Updated"
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(req, context) {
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

  try {
    const params = await context.params;

    const client = await getClientPromise();
    const db = client.db("library");

    await db.collection("books").updateOne(
      { _id: new ObjectId(params.id) },
      { $set: { status: "DELETED" } }
    );

    return NextResponse.json({
      message: "Soft deleted"
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}