export function GET() {
  return Response.json({
    status: "ok",
    service: "flowdesk-web",
    timestamp: new Date().toISOString(),
  });
}
