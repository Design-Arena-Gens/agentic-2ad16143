export async function POST(request) {
  try {
    const body = await request.json();
    // In a real app, send to CRM/Sheet/Email. For now, just echo back.
    console.log("New order:", body);

    return new Response(
      JSON.stringify({ ok: true, message: "order_received" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (e) {
    return new Response(
      JSON.stringify({ ok: false, message: "invalid_request" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
}
