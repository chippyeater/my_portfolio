interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
  addEventListener?: (type: string, listener: () => void) => void;
}

function getConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === "undefined") return undefined;
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    mozConnection?: NetworkInformationLike;
    webkitConnection?: NetworkInformationLike;
  };
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
}

/** Session caches so revisited views and switched tabs render immediately without flicker. */
export const loadedFullSrcCache = new Set<string>();
export const loadedPreviewSrcCache = new Set<string>();

let adaptiveSlow = false;
let consecutiveFastLoads = 0;

function readHintSlow(): boolean {
  const conn = getConnection();
  if (!conn) return false;
  if (conn.saveData) return true;
  if (
    conn.effectiveType === "slow-2g" ||
    conn.effectiveType === "2g" ||
    conn.effectiveType === "3g"
  ) {
    return true;
  }
  if (typeof conn.downlink === "number" && conn.downlink > 0 && conn.downlink < 1.8) {
    return true;
  }
  return false;
}

/** True on explicit Data Saver or 2G connections (caps non-priority upgrades to save bandwidth). */
export function isSaveDataMode(): boolean {
  const conn = getConnection();
  if (!conn) return false;
  return (
    Boolean(conn.saveData) ||
    conn.effectiveType === "slow-2g" ||
    conn.effectiveType === "2g"
  );
}

/** True when either Network Information API hints slow OR recent image downloads were slow. */
export function isSlowNetwork(): boolean {
  return adaptiveSlow || readHintSlow();
}

/**
 * Update runtime slow-network detection from observed download durations.
 * This catches cases where navigator.connection reports "4g" on Wi-Fi while the
 * origin (e.g. GitHub Pages) is throttled to tens of KB/s, or on Safari/WebViews
 * where navigator.connection is unavailable.
 */
export function reportImageTiming(durationMs: number, kind: "preview" | "full"): void {
  // Ignore near-instant disk/memory cache hits.
  if (durationMs < 12) return;

  const slowThreshold = kind === "preview" ? 260 : 900;
  const fastThreshold = kind === "preview" ? 95 : 280;

  if (durationMs >= slowThreshold) {
    adaptiveSlow = true;
    consecutiveFastLoads = 0;
    return;
  }

  if (durationMs <= fastThreshold && !readHintSlow()) {
    consecutiveFastLoads += 1;
    if (consecutiveFastLoads >= 3) {
      adaptiveSlow = false;
    }
  } else {
    consecutiveFastLoads = 0;
  }
}

const conn = getConnection();
if (conn?.addEventListener) {
  conn.addEventListener("change", () => {
    if (readHintSlow()) {
      adaptiveSlow = true;
      consecutiveFastLoads = 0;
    } else {
      adaptiveSlow = false;
      consecutiveFastLoads = 0;
    }
    flushQueue();
  });
}

// ── Priority-aware upgrade queue ────────────────────────────────────────────
// On slow networks, let all visible low-res previews finish arriving before
// heavy high-res upgrades compete for the same narrow bandwidth pipe.

interface QueuedUpgrade {
  priority: boolean;
  cancelled: boolean;
  run: (done: () => void) => void;
  activeDone?: () => void;
}

let activePreviewCount = 0;
let activeUpgradeCount = 0;
let previewHoldTimer: number | null = null;
const upgradeQueue: QueuedUpgrade[] = [];

function clearPreviewHoldTimer() {
  if (previewHoldTimer !== null && typeof window !== "undefined") {
    window.clearTimeout(previewHoldTimer);
    previewHoldTimer = null;
  }
}

export function beginPreviewLoad(): void {
  activePreviewCount += 1;
}

export function endPreviewLoad(): void {
  activePreviewCount = Math.max(0, activePreviewCount - 1);
  if (activePreviewCount === 0) {
    clearPreviewHoldTimer();
  }
  flushQueue();
}

function getMaxConcurrentUpgrades(): number {
  if (isSaveDataMode()) return 1;
  if (isSlowNetwork()) return 2;
  return 6;
}

function flushQueue(): void {
  if (upgradeQueue.length === 0) return;

  const slow = isSlowNetwork();
  if (slow && activePreviewCount > 0) {
    // Wait briefly so visible low-res previews don't stall behind a large image,
    // with a safety timer so one stuck preview can never block upgrades forever.
    if (previewHoldTimer === null && typeof window !== "undefined") {
      previewHoldTimer = window.setTimeout(() => {
        previewHoldTimer = null;
        drainQueue();
      }, 900);
    }
    return;
  }

  clearPreviewHoldTimer();
  drainQueue();
}

function drainQueue(): void {
  const maxConcurrent = getMaxConcurrentUpgrades();

  while (activeUpgradeCount < maxConcurrent && upgradeQueue.length > 0) {
    const next = upgradeQueue.shift();
    if (!next || next.cancelled) continue;

    activeUpgradeCount += 1;
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      next.activeDone = undefined;
      activeUpgradeCount = Math.max(0, activeUpgradeCount - 1);
      flushQueue();
    };

    next.activeDone = done;
    next.run(done);
  }
}

export function enqueueHighResUpgrade(
  priority: boolean,
  run: (done: () => void) => void
): () => void {
  const item: QueuedUpgrade = { priority, cancelled: false, run };

  if (priority) {
    const firstNormalIdx = upgradeQueue.findIndex((q) => !q.priority);
    if (firstNormalIdx === -1) {
      upgradeQueue.push(item);
    } else {
      upgradeQueue.splice(firstNormalIdx, 0, item);
    }
  } else {
    upgradeQueue.push(item);
  }

  flushQueue();

  return () => {
    item.cancelled = true;
    const idx = upgradeQueue.indexOf(item);
    if (idx !== -1) {
      upgradeQueue.splice(idx, 1);
    } else if (item.activeDone) {
      item.activeDone();
    }
  };
}
