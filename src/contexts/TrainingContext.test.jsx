import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  TrainingProvider,
  useTraining
} from "./TrainingContext";

function wrapper({ children }) {
  return (
    <TrainingProvider>
      {children}
    </TrainingProvider>
  );
}

describe("Training state", () => {
  it("starts with zero training minutes", () => {
    const { result } = renderHook(useTraining, { wrapper });

    expect(result.current.totalMinutes).toBe(0);
  });

  it("records a completed training session", () => {
    const { result } = renderHook(useTraining, { wrapper });

    act(() => {
      result.current.completeSession(60);
    });

    expect(result.current.totalMinutes).toBe(60);
    expect(result.current.sessions).toHaveLength(1);
    expect(result.current.streak).toBe(1);
  });

  it("records soccer study without adding training hours", () => {
    const { result } = renderHook(useTraining, { wrapper });

    act(() => {
      result.current.recordStudyDay();
    });

    expect(result.current.streak).toBe(1);
    expect(result.current.totalMinutes).toBe(0);
  });

  it("locks training during injury recovery", () => {
    const { result } = renderHook(useTraining, { wrapper });

    act(() => {
      result.current.startInjury(7);
    });

    expect(result.current.trainingLocked).toBe(true);

    act(() => {
      result.current.completeSession(60);
    });

    expect(result.current.totalMinutes).toBe(0);
    expect(result.current.sessions).toHaveLength(0);
  });

  it("prevents ending injury recovery early", () => {
    const { result } = renderHook(useTraining, { wrapper });

    act(() => {
      result.current.startInjury(7);
    });

    act(() => {
      result.current.endInjury();
    });

    expect(result.current.trainingLocked).toBe(true);
  });

  it("saves a recovery check-in", () => {
    const { result } = renderHook(useTraining, { wrapper });

    act(() => {
      result.current.startInjury(7);
    });

    act(() => {
      result.current.recordRecoveryCheckIn(
        "Still recovering",
        "Taking time to rest."
      );
    });

    expect(result.current.recoveryCheckIns).toHaveLength(1);
    expect(result.current.totalMinutes).toBe(0);
    expect(result.current.todayStatus).toBe("injured");
  });
});