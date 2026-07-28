import clientPromise from "@/lib/mongodb"

export async function GET() {
  const client = await clientPromise
  const db = client.db("tasks-db")

  const tasks = await db.collection("tasks").find().toArray()

  return Response.json(tasks)
}

export async function POST(req) {
  const body = await req.json()

  const client = await clientPromise
  const db = client.db("tasks-db")

  await db.collection("tasks").insertOne({
    title: body.title,
    completed: false,
  })

  return Response.json({ success: true })
}

export async function DELETE(req) {
  const { id } = await req.json()

  const client = await clientPromise
  const db = client.db("tasks-db")

  await db.collection("tasks").deleteOne({ _id: new ObjectId(id) })

  return Response.json({ success: true })
}