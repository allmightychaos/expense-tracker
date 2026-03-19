import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const { name, amount, date, category, payment_method } = body;

  if (!name || amount === undefined || !date || !category || !payment_method) {
    return new Response("Missing required fields", { status: 400 });
  }

  const store = getStore("expenses");

  let expenses = [];
  try {
    const existing = await store.get("expenses", { type: "json" });
    if (existing) expenses = existing;
  } catch {
    expenses = [];
  }

  expenses.push({ name, amount, date, category, payment_method });

  await store.setJSON("expenses", expenses);

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};

export const config = {
  path: "/api/expense",
};
