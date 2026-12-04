// Copyright © 2026 Christopher Snow
// Material Symbols Rounded cloud_download and check © Google, Apache-2.0.
import type { useAppStatus } from "./useAppStatus";
import { runningBuild } from "./identity";

type AppStatus = ReturnType<typeof useAppStatus>;
export type IndicatorState =
  "ready" | "busy" | "neutral" | "unavailable" | "paused" | "update";

/** Describe the offline/app operation, never the FFmpeg cell's execution. */
export function indicatorState(
  app: Pick<
    AppStatus,
    | "version"
    | "phase"
    | "pending"
    | "deployed"
    | "checkingOffline"
    | "saving"
    | "removing"
    | "cancelling"
    | "offline"
    | "ready"
    | "interrupted"
    | "downloadFailed"
  >,
): IndicatorState {
  if (
    app.saving ||
    app.checkingOffline ||
    app.offline === "offlineSaving" ||
    app.removing ||
    app.cancelling ||
    app.phase === "downloading" ||
    app.phase === "restarting"
  )
    return "busy";
  if (app.phase === "updatePaused" || (app.interrupted && !app.ready))
    return "paused";
  // Preserve the prior visible cue for an available/prepared update. Neither
  // failing a release check nor deferring an update invalidates a saved copy.
  if (app.pending || (app.deployed && app.deployed.build !== runningBuild))
    return "update";
  if (app.ready) return "ready";
  if (
    app.offline === "offlineUnavailable" ||
    app.offline === "offlineIncomplete" ||
    app.downloadFailed
  )
    return "unavailable";
  if (app.version === "checking") return "busy";
  return "neutral";
}

export function StatusIndicator({ state }: { state: IndicatorState }) {
  return (
    <span className="lab-header-visual" aria-hidden="true">
      <svg
        data-symbol="cloud_download"
        width="24"
        height="24"
        viewBox="0 -960 960 960"
        focusable="false"
      >
        <path d="M440-474v-242q-76 14-118 73.5T280-520h-20q-58 0-99 41t-41 99q0 58 41 99t99 41h480q42 0 71-29t29-71q0-42-29-71t-71-29h-60v-80q0-48-22-89.5T600-680v-93q74 35 117 103.5T760-520q69 8 114.5 59.5T920-340q0 75-52.5 127.5T740-160H260q-91 0-155.5-63T40-377q0-78 47-139t123-78q17-72 85-137t145-65q33 0 56.5 23.5T520-716v242l36-35q11-11 27.5-11t28.5 12q11 11 11 28t-11 28L508-348q-12 12-28 12t-28-12L348-452q-11-11-11.5-27.5T348-508q11-11 27.5-11.5T404-509l36 35Zm40-44Z" />
      </svg>
      <span className="lab-header-badge" data-badge={state}>
        {state === "ready" && (
          <svg viewBox="0 -960 960 960" aria-hidden="true">
            <path d="m389-369 299-299q10.91-11 25.45-11Q728-679 739-668t11 25.58q0 14.58-10.61 25.19L415-292q-10.91 11-25.45 11Q375-281 364-292L221-435q-11-11-11-25.5t11-25.5q11-11 25.67-11 14.66 0 25.33 11l117 117Z" />
          </svg>
        )}
        {state === "busy" && (
          <svg viewBox="0 0 12 12">
            <path
              d="M6 1a5 5 0 1 1-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
        {state === "neutral" && (
          <svg viewBox="0 0 12 12">
            <path
              d="M3 6h6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
        {state === "unavailable" && (
          <svg viewBox="0 0 12 12">
            <path
              d="M6 2v5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="6" cy="10" r="1" />
          </svg>
        )}
        {state === "paused" && (
          <svg viewBox="0 0 12 12">
            <path
              d="M4 2v8M8 2v8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
    </span>
  );
}
