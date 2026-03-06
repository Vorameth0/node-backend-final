import { NextResponse } from "next/server";
import { getClientPromise } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}

export async function GET(req, context) {
  try {
    const params = await context.params;

    const client = await getClientPromise();
    const db = client.db("library");

    const book = await db.collection("books").findOne({
      _id: new ObjectId(params.id)
    });

    if (!book) {
      return NextResponse.json(
        { error: "Book not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(book);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch book" },
      { status: 500 }
    );
  }
}

export async function PATCH(req, context) {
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
      message: "Book updated"
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to update book" },
      { status: 500 }
    );
  }
}

export async function DELETE(req, context) {
  try {
    const params = await context.params;

    const client = await getClientPromise();
    const db = client.db("library");

    await db.collection("books").deleteOne({
      _id: new ObjectId(params.id)
    });

    return NextResponse.json({
      message: "Book deleted"
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to delete book" },
      { status: 500 }
    );
  }
}