const PLUGIN_IDS = new Set(["weave", "reader", "ir", "exam", "todo", "all"]);

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function todayKey(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

async function readDay(env, day) {
  const raw = await env.DOWNLOAD_STATS.get(`day:${day}`);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function writeDay(env, day, data) {
  await env.DOWNLOAD_STATS.put(`day:${day}`, JSON.stringify(data));
}

async function increment(env, pluginId) {
  const day = todayKey();
  const row = await readDay(env, day);
  row[pluginId] = Number(row[pluginId] || 0) + 1;
  await writeDay(env, day, row);
  return { day, count: row[pluginId] };
}

async function readTarget(env, pluginId) {
  const fromKv = await env.DOWNLOAD_STATS.get(`target:${pluginId}`);
  if (fromKv && fromKv.trim()) return fromKv.trim();
  return null;
}

function summarize(daysMap, days) {
  const ids = ["weave", "reader", "ir", "exam", "todo", "all"];
  const byPlugin = Object.fromEntries(ids.map((id) => [id, 0]));
  const series = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    const rowRaw = daysMap[key] || {};
    const row = { date: key };
    for (const id of ids) {
      const n = Number(rowRaw[id] || 0);
      row[id] = n;
      byPlugin[id] += n;
    }
    series.push(row);
  }
  const sumRange = (slice) =>
    slice.reduce((acc, row) => acc + ids.reduce((s, id) => s + Number(row[id] || 0), 0), 0);
  const todayTotal = ids.reduce((s, id) => s + Number(series.at(-1)?.[id] || 0), 0);
  const pack = byPlugin.all;
  const singles = ids.slice(0, -1).reduce((s, id) => s + byPlugin[id], 0);
  return {
    source: "remote",
    today: todayTotal,
    last7: sumRange(series.slice(-7)),
    last30: sumRange(series),
    series,
    byPlugin,
    packShare: pack / Math.max(1, pack + singles),
  };
}

async function handleStats(request, env, url) {
  const auth = request.headers.get("Authorization") || "";
  const token = env.STATS_TOKEN || "";
  if (token) {
    const expected = `Bearer ${token}`;
    if (auth !== expected) {
      return json({ error: "unauthorized" }, 401);
    }
  }
  const days = Math.max(1, Math.min(Number(url.searchParams.get("days") || 30), 366));
  const today = new Date();
  const daysMap = {};
  for (let i = 0; i < days; i += 1) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    daysMap[key] = await readDay(env, key);
  }
  return json(summarize(daysMap, days));
}

async function handleSetTargets(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const token = env.STATS_TOKEN || "";
  if (token) {
    const expected = `Bearer ${token}`;
    if (auth !== expected) {
      return json({ error: "unauthorized" }, 401);
    }
  }
  const body = await request.json();
  const targets = body?.targets && typeof body.targets === "object" ? body.targets : body;
  const saved = {};
  for (const [key, value] of Object.entries(targets || {})) {
    if (!PLUGIN_IDS.has(key)) continue;
    if (typeof value !== "string" || !value.trim()) continue;
    await env.DOWNLOAD_STATS.put(`target:${key}`, value.trim());
    saved[key] = value.trim();
  }
  return json({ ok: true, targets: saved });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization",
        },
      });
    }

    if (path === "/api/dl-stats" && request.method === "GET") {
      return handleStats(request, env, url);
    }

    if (path === "/api/dl-targets" && request.method === "POST") {
      return handleSetTargets(request, env);
    }

    const dlMatch = path.match(/^\/dl\/([a-z0-9-]+)$/i);
    if (dlMatch && request.method === "GET") {
      const pluginId = dlMatch[1].toLowerCase();
      if (!PLUGIN_IDS.has(pluginId)) {
        return json({ error: `unknown plugin: ${pluginId}` }, 404);
      }
      await increment(env, pluginId);
      const target = await readTarget(env, pluginId);
      if (!target) {
        return json(
          {
            error: `no redirect target for ${pluginId}`,
            hint: "POST /api/dl-targets with Authorization Bearer token to set URLs",
          },
          404
        );
      }
      return Response.redirect(target, 302);
    }

    return json({
      service: "weave-download-counter",
      routes: ["/dl/:plugin", "/api/dl-stats", "/api/dl-targets"],
    });
  },
};
