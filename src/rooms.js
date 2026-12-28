const host = "cuqheflmtmfgslbkukdj.supabase.co";
const apikey = "sb_publishable_NZU1wnUG1Pv6rqi7lf1oaA_Xs3QcjIF";
const rpcUrl = "https://" + host + "/rest/v1/rpc/caro_arena";

let realtimeModPromise = null;
export function preloadRealtime() {
  realtimeModPromise ??= import("@supabase/realtime-js").catch(() => {
    realtimeModPromise = null;
    return null;
  });
  return realtimeModPromise;
}

export async function rpc(action, token, room, rev, cell) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const res = await fetch(rpcUrl, {
      method: "POST",
      headers: { apikey, "Content-Type": "application/json" },
      body: JSON.stringify({ action, token, room, rev, cell }),
      signal: controller.signal,
    });
    const data = await res.json();
    if (!res.ok) throw Error(data.message);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

// Best-effort room deletion during tab close / pagehide using keepalive fetch.
export function leaveKeepalive(token, room) {
  if (!token || !room || typeof fetch !== "function") return;
  try {
    fetch(rpcUrl, {
      method: "POST",
      headers: { apikey, "Content-Type": "application/json" },
      body: JSON.stringify({ action: "leave", token, room }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

// True low-latency Realtime sync:
// - Authoritative server responses are broadcast immediately over WebSockets (0ms peer apply),
//   eliminating the 2nd HTTP round-trip on every move & rematch vote.
// - Presence tracks whether both seats are actively connected so stale rooms can be cleaned up
//   when both players leave without breaking single-player reloads.
export function watch(game, callbacks) {
  const cb =
    typeof callbacks === "function" ? { onSync: callbacks } : callbacks || {};
  const myKey = (game.token || "").slice(0, 12) || String(game.seat || "p");

  let client,
    channel,
    connected = false,
    stopped = false,
    syncTimer,
    pollTimer,
    peerPresent = false,
    presentCount = 1;

  const schedulePoll = () => {
    clearTimeout(pollTimer);
    if (stopped) return;
    // Gentle safety-net poll when WS is live; faster fallback if WS is unavailable.
    const delay = connected ? 12000 : 2800;
    pollTimer = setTimeout(() => {
      if (stopped) return;
      if (!document.hidden) cb.onSync?.();
      schedulePoll();
    }, delay);
  };

  const wake = () => {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      if (!stopped) cb.onSync?.();
    }, 0);
  };

  const visibility = () => {
    if (!document.hidden) wake();
  };

  const emitPresence = () => {
    if (!channel) return;
    try {
      const state = channel.presenceState?.() || {};
      const keys = Object.keys(state);
      presentCount = keys.length;
      peerPresent = keys.some((k) => k !== myKey);
      cb.onPresence?.({ peerPresent, presentCount, connected });
    } catch {}
  };

  window.addEventListener("online", wake);
  document.addEventListener("visibilitychange", visibility);
  schedulePoll();

  const sendEvent = (event, payload = {}) => {
    if (!connected || !channel) return;
    channel
      .send({ type: "broadcast", event, payload })
      .catch(() => {});
  };

  const notify = (snapshot) => {
    if (snapshot) {
      sendEvent("state", snapshot);
    } else {
      sendEvent("refresh", {});
    }
  };

  const sendPrefs = (prefs) => {
    if (prefs) sendEvent("prefs", prefs);
  };

  const sendEmote = (emote) => {
    if (emote) sendEvent("emote", emote);
  };

  preloadRealtime().then((mod) => {
    if (stopped || !mod) return;
    const { RealtimeClient } = mod;
    client = new RealtimeClient("wss://" + host + "/realtime/v1", {
      params: { apikey },
    });
    channel = client.channel("caro:" + game.channel, {
      config: {
        broadcast: { self: false },
        presence: { key: myKey },
      },
    });
    channel
      .on("broadcast", { event: "state" }, ({ payload }) => {
        if (stopped || !payload) return;
        cb.onState?.(payload);
      })
      .on("broadcast", { event: "refresh" }, wake)
      .on("broadcast", { event: "prefs" }, ({ payload }) => {
        if (stopped || !payload) return;
        cb.onPrefs?.(payload);
      })
      .on("broadcast", { event: "prefs_req" }, () => {
        if (stopped) return;
        cb.onPrefsRequest?.();
      })
      .on("broadcast", { event: "emote" }, ({ payload }) => {
        if (stopped || !payload) return;
        cb.onEmote?.(payload);
      })
      .on("presence", { event: "sync" }, emitPresence)
      .on("presence", { event: "join" }, ({ key }) => {
        emitPresence();
        if (key && key !== myKey) {
          cb.onPrefsRequest?.();
          wake();
        }
      })
      .on("presence", { event: "leave" }, emitPresence)
      .subscribe((status) => {
        if (stopped) return;
        connected = status === "SUBSCRIBED";
        cb.onPresence?.({ peerPresent, presentCount, connected });
        schedulePoll();
        if (connected) {
          channel.track({ uid: myKey, at: Date.now() }).catch(() => {});
          // Announce presence & sync once on connect
          sendEvent("refresh", {});
          sendEvent("prefs_req", {});
          wake();
        }
      });
  });

  return {
    notify,
    sendPrefs,
    sendEmote,
    getState() {
      return { connected, peerPresent, presentCount };
    },
    close() {
      stopped = true;
      clearTimeout(syncTimer);
      clearTimeout(pollTimer);
      window.removeEventListener("online", wake);
      document.removeEventListener("visibilitychange", visibility);
      try {
        channel?.untrack?.();
      } catch {}
      client?.disconnect();
    },
  };
}
