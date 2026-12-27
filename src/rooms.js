const host = "cuqheflmtmfgslbkukdj.supabase.co";
const apikey = "sb_publishable_NZU1wnUG1Pv6rqi7lf1oaA_Xs3QcjIF";
export async function rpc(action, token, room, rev, cell) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const read = action === "sync";
    const endpoint = read ? "caro_state" : "caro_play";
    const res = await fetch("https://" + host + "/rest/v1/rpc/" + endpoint, {
      method: "POST",
      headers: { apikey, "Content-Type": "application/json" },
      body: JSON.stringify(
        read ? { token, room } : { action, token, room, rev, cell },
      ),
      signal: controller.signal,
    });
    const data = await res.json();
    if (!res.ok) throw Error(data.message);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

// Broadcast only wakes the peer. Game state always comes from the locked RPC.
export function watch(game, sync) {
  let client,
    channel,
    connected = false,
    stopped = false,
    timeout;
  const wake = () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      if (!stopped) sync();
    }, 40);
  };
  const interval = setInterval(() => {
    if (!document.hidden) sync();
  }, 6000);
  const visibility = () => {
    if (!document.hidden) wake();
  };
  window.addEventListener("online", wake);
  document.addEventListener("visibilitychange", visibility);
  const notify = () => {
    if (connected)
      channel
        .send({ type: "broadcast", event: "refresh", payload: {} })
        .catch(() => {});
  };
  import("@supabase/realtime-js")
    .then(({ RealtimeClient }) => {
      if (stopped) return;
      client = new RealtimeClient("wss://" + host + "/realtime/v1", {
        params: { apikey },
      });
      channel = client.channel("caro:" + game.channel);
      channel
        .on("broadcast", { event: "refresh" }, wake)
        .subscribe((status) => {
          connected = status === "SUBSCRIBED";
          if (connected) {
            notify();
            wake();
          }
        });
    })
    .catch(() => {}); // Periodic resync also works when WebSockets are unavailable.
  return {
    notify,
    close() {
      stopped = true;
      clearTimeout(timeout);
      clearInterval(interval);
      window.removeEventListener("online", wake);
      document.removeEventListener("visibilitychange", visibility);
      client?.disconnect();
    },
  };
}
