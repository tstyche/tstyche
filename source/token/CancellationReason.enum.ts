export const enum CancellationReason {
  ConfigChange = "configChange",
  ConfigError = "configError",
  FailFast = "failFast",
  Shutdown = "shutdown",
  /** @deprecated Use `CancellationReason.Shutdown` instead. */
  WatchClose = CancellationReason.Shutdown,
}
