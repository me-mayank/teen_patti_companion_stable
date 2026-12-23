// Socket updates provide immediacy; polling repairs missed notifications.
// Hidden tabs do no background reads and refresh immediately when reopened.
export function createRefreshScheduler({ refresh, isConnected = () => false, onVisibility = () => {},
  connectedMs = 60000, disconnectedMs = 10000,
  document: page = globalThis.document, setTimer = setTimeout, clearTimer = clearTimeout }) {
  let timer = null, scheduledDelay, running = null, disposed = false;
  const visible = () => !page?.hidden;
  function cancel() { if (timer !== null) clearTimer(timer); timer = null; }
  function reschedule() {
    if (disposed || !visible() || running) return;
    const delay = isConnected() ? connectedMs : disconnectedMs;
    // Repeated connect_error events must not keep moving the fallback deadline.
    if (timer !== null && scheduledDelay === delay) return;
    cancel();
    scheduledDelay = delay;
    timer = setTimer(refreshNow, delay);
  }
  function refreshNow() {
    cancel();
    if (disposed || !visible()) return Promise.resolve();
    if (running) return running;
    running = Promise.resolve().then(refresh).catch(() => {}).finally(() => { running = null; reschedule(); });
    return running;
  }
  function visibilityChanged() {
    cancel();
    onVisibility(visible());
    if (visible()) refreshNow();
  }
  page?.addEventListener('visibilitychange', visibilityChanged);
  onVisibility(visible());
  reschedule();
  return { reschedule, dispose() { disposed = true; cancel(); page?.removeEventListener('visibilitychange', visibilityChanged); } };
}
