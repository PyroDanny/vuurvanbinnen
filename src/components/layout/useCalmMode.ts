"use client";
import { useSyncExternalStore } from "react";

const KEY = "vvb-motion";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function getSnapshot() {
  return document.documentElement.dataset.motion === "calm";
}
function getServerSnapshot() {
  return false;
}

export function useCalmMode() {
  const calm = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function setCalm(on: boolean) {
    if (on) document.documentElement.dataset.motion = "calm";
    else delete document.documentElement.dataset.motion;
    try {
      localStorage.setItem(KEY, on ? "calm" : "normal");
    } catch {}
    listeners.forEach((cb) => cb());
  }

  return { calm, setCalm, toggle: () => setCalm(!calm) };
}
