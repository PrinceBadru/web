export function apiError(code: string, message: string, status = 400, details?: unknown) {
  return Response.json(
    { code, message, details: details ?? null, requestId: crypto.randomUUID() },
    { status },
  );
}
