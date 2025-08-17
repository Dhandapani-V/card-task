let counter = 4;
let items = [
  { id: 1, title: "Card 1", description: "First mock item", image: "" },
  { id: 2, title: "Card 2", description: "Second mock item", image: "" },
  { id: 3, title: "Card 3", description: "Third mock item", image: "" },
];

export async function GET() {
  return Response.json({ items });
}

export async function POST(req) {
  const body = await req.json();
  if (!body.title) {
    return new Response("Title is required", { status: 400 });
  }

  const newItem = {
    id: counter++,
    title: body.title,
    description: body.description || "No description",
    image: body.image || "",
  };
  items.unshift(newItem);
  return Response.json({ item: newItem }, { status: 201 });
}

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return new Response("Not found", { status: 404 });
  const [removed] = items.splice(idx, 1);
  return Response.json({ removed });
}
