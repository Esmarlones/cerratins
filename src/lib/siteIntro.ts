const STORAGE_KEY = "cerratins-intro-day-v1";

function todayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** True se a intro ainda não rodou hoje neste browser. */
export function shouldPlayIntro() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== todayKey();
  } catch {
    return true;
  }
}

export function markIntroSeen() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, todayKey());
  } catch {
    // ignore quota / private mode
  }
}

export const INTRO_START_EVENT = "cerratins:intro-start";
export const INTRO_DONE_EVENT = "cerratins:intro-done";

export function dispatchIntroStart() {
  window.dispatchEvent(new Event(INTRO_START_EVENT));
}

export function dispatchIntroDone() {
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}
