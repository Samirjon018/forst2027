-- frost27 event & engagement summary helper in Lua

local Analytics = {}

function Analytics.summarize(events)
  local total = 0
  local by_type = {}

  for _, ev in ipairs(events or {}) do
    total = total + 1
    local kind = ev.type or "unknown"
    by_type[kind] = (by_type[kind] or 0) + 1
  end

  return {
    total_events = total,
    by_type = by_type,
  }
end

local sample_events = {
  { type = "page_view" },
  { type = "wish_created" },
  { type = "wish_liked" },
  { type = "card_exported" },
}

local summary = Analytics.summarize(sample_events)
print("FROST27 Lua Analytics -> total_events:", summary.total_events)
for k, v in pairs(summary.by_type) do
  print(string.format("  - %s: %d", k, v))
end

return Analytics