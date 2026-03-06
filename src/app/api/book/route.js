import { NextResponse } from "next/server";
import { getClientPromise } from "@/lib/mongodb";

const corsHeaders = {
  "Access-Control-Allow-Origin": "http://localhost:5173",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: corsHeaders
  });
}

export async function GET() {
  try {
    const client = await getClientPromise();
    const db = client.db("library");

    const books = await db.collection("books").find({}).toArray();

    return NextResponse.json(books, {
      status: 200,
      headers: corsHeaders
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch books" },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const client = await getClientPromise();
    const db = client.db("library");

    const result = await db.collection("books").insertOne({
      title: body.title,
      author: body.author,
      available: true,
      createdAt: new Date()
    });

    return NextResponse.json(
      {
        message: "Book created",
        id: result.insertedId
      },
      { status: 201, headers: corsHeaders }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create book" },
      { status: 500, headers: corsHeaders }
    );
  }
}