/** Backward-compatible server-only entrypoint; the client-safe RPC module is editorial-workspace.ts. */
export { discoverStoryCandidates, listEditorialQueue, recordEditorialDecision } from "./editorial-workspace";
