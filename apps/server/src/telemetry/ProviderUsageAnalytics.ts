import type {
  OrchestrationThreadActivity,
  Project,
  ProviderInteractionMode,
  ProviderRuntimeMode,
  RunId,
} from "@t3tools/contracts";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";

export interface ProviderTurnAnalyticsContext {
  readonly runId?: RunId | undefined;
  readonly modelSelection:
    | Project["modelSelection"]
    | OrchestrationThreadActivity["modelSelection"]
    | undefined;
  readonly runtimeMode?: ProviderRuntimeMode | undefined;
  readonly interactionMode?: ProviderInteractionMode | undefined;
  readonly origin?: string | undefined;
  readonly segment?: string | undefined;
  readonly restartContinuation?: boolean | undefined;
}

export interface ProviderTurnReport {
  readonly driver: string;
  readonly providerTurn: number;
  readonly context: ProviderTurnAnalyticsContext | undefined;
}

export interface RunSettledReport {
  readonly runId: RunId;
  readonly status: string;
  readonly completedAt: string;
  readonly childrenRunning: boolean;
}

/**
 * Passive provider telemetry was removed. This reference remains so the
 * orchestration runtime can keep its seam without collecting or sending usage data.
 */
export class ProviderTurnAnalytics extends Context.Reference<{
  readonly runStarted: (input: {
    readonly runId: RunId;
    readonly driver: string;
    readonly context: ProviderTurnAnalyticsContext;
  }) => Effect.Effect<void>;
  readonly turnCompleted: (report: ProviderTurnReport) => Effect.Effect<void>;
  readonly runSettled: (report: RunSettledReport) => Effect.Effect<void>;
}>("t3/telemetry/ProviderTurnAnalytics", {
  defaultValue: () => ({
    runStarted: () => Effect.void,
    turnCompleted: () => Effect.void,
    runSettled: () => Effect.void,
  }),
}) {}
