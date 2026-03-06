import { NextResponse } from "next/server";
import { getClientPromise } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { requireAuth } from "@/lib/auth";

export async function PATCH(req, { params }) {

  const user = requireAuth(req);

  if (!user || user.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const body = await req.json();

  const client = await getClientPromise();
  const db = client.db("library");

  await db.collection("borrow_requests").updateOne(
    { _id: new ObjectId(params.id) },
    { $set: { requestStatus: body.status } }
  );

  return NextResponse.json({
    message: "Request status updated"
  });
}