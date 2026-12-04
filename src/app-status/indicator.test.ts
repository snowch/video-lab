// Copyright © 2026 Christopher Snow
import { expect, test } from "vitest";
import { indicatorState } from "./indicator";

const initial = {
  version: "latest",
  phase: null,
  saving: false,
  checkingOffline: false,
  removing: false,
  cancelling: false,
  offline: "offlineIdle",
  ready: false,
  interrupted: false,
  downloadFailed: false,
} as const;

test("the overlay reflects actual offline availability and operations", () => {
  expect(indicatorState(initial)).toBe("neutral");
  expect(indicatorState({ ...initial, version: "checking" })).toBe("busy");
  expect(indicatorState({ ...initial, saving: true })).toBe("busy");
  expect(indicatorState({ ...initial, interrupted: true })).toBe("paused");
  expect(indicatorState({ ...initial, downloadFailed: true })).toBe(
    "unavailable",
  );
  expect(indicatorState({ ...initial, offline: "offlineUnavailable" })).toBe(
    "unavailable",
  );
  const ready = { ...initial, offline: "offlineReady", ready: true } as const;
  expect(indicatorState(ready)).toBe("ready");
  expect(indicatorState({ ...ready, checkingOffline: true })).toBe("busy");
  expect(indicatorState({ ...ready, version: "offlineCheck" })).toBe("ready");
  expect(indicatorState({ ...ready, version: "failedCheck" })).toBe("ready");
  expect(indicatorState({ ...ready, downloadFailed: true })).toBe("ready");
  expect(indicatorState({ ...ready, phase: "restarting" })).toBe("busy");
  expect(indicatorState({ ...ready, phase: "updatePaused" })).toBe("ready");
  expect(indicatorState({ ...initial, phase: "updatePaused" })).toBe("paused");
  expect(indicatorState({ ...initial, offline: "offlineIncomplete" })).toBe(
    "unavailable",
  );
  expect(indicatorState({ ...ready, removing: true })).toBe("busy");
});
