const token = Math.random().toString(36);
fetch("/api/private", { headers: { "X-API-Key": token } });
