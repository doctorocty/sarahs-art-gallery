// Shared visitor notes backed by Upstash Redis.
// Uses the Upstash REST API directly, so no npm package or build step is required.

const NOTES_KEY = "notes";
const MAX_NOTES = 200;
const MAX_MESSAGE_LENGTH = 400;

function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Upstash Redis is not configured. Check KV_REST_API_URL and KV_REST_API_TOKEN.");
  }

  return { url: url.replace(/\/$/, ""), token };
}

async function redisCommand(command) {
  const { url, token } = getRedisConfig();
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(command)
  });

  if (!response.ok) {
    throw new Error(`Upstash request failed with status ${response.status}`);
  }

  const payload = await response.json();
  if (payload.error) throw new Error(payload.error);
  return payload.result;
}

function normalizeNote(input) {
  const raw = typeof input === "string"
    ? input
    : (input && (input.message ?? input.text ?? input.note));

  if (typeof raw !== "string") return null;
  const message = raw.trim().slice(0, MAX_MESSAGE_LENGTH);
  if (!message) return null;

  // Preserve optional display metadata while enforcing a consistent message field.
  const note = {
    ...(input && typeof input === "object" && !Array.isArray(input) ? input : {}),
    message,
    createdAt: new Date().toISOString()
  };

  // Do not store client-supplied fields that could override the validated message/time.
  note.message = message;
  note.createdAt = new Date().toISOString();
  return note;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method === "GET") {
    try {
      const entries = await redisCommand(["LRANGE", NOTES_KEY, "0", String(MAX_NOTES - 1)]);
      const notes = (entries || []).flatMap((entry) => {
        try {
          const parsed = typeof entry === "string" ? JSON.parse(entry) : entry;
          return parsed && typeof parsed === "object" ? [parsed] : [];
        } catch {
          return [];
        }
      });
      return res.status(200).json({ notes });
    } catch (error) {
      console.error("GET /api/notes failed:", error);
      return res.status(503).json({ error: "Notes are temporarily unavailable." });
    }
  }

  if (req.method === "POST") {
    try {
      const note = normalizeNote(req.body);
      if (!note) {
        return res.status(400).json({ error: "Please provide a non-empty note (up to 400 characters)." });
      }

      await redisCommand(["LPUSH", NOTES_KEY, JSON.stringify(note)]);
      await redisCommand(["LTRIM", NOTES_KEY, "0", String(MAX_NOTES - 1)]);

      const entries = await redisCommand(["LRANGE", NOTES_KEY, "0", String(MAX_NOTES - 1)]);
      const notes = (entries || []).flatMap((entry) => {
        try {
          const parsed = typeof entry === "string" ? JSON.parse(entry) : entry;
          return parsed && typeof parsed === "object" ? [parsed] : [];
        } catch {
          return [];
        }
      });

      return res.status(201).json({ success: true, notes });
    } catch (error) {
      console.error("POST /api/notes failed:", error);
      return res.status(503).json({ error: "Your note could not be saved. Please try again." });
    }
  }

  res.setHeader("Allow", "GET, POST, OPTIONS");
  return res.status(405).json({ error: "Method not allowed." });
}
