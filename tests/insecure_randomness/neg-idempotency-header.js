const requestId = Math.random().toString(36);
fetch("/api/submit", { method: "POST", headers: { "Idempotency-Key": requestId } });
