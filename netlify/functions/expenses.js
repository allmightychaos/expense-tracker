import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "GET") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const store = getStore("expenses");

  let expenses = [];
  try {
    const existing = await store.get("expenses", { type: "json" });
    if (existing) expenses = existing;
  } catch {
    expenses = [];
  }

  return new Response(JSON.stringify(expenses), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};

export const config = {
  path: "/api/expenses",
};
