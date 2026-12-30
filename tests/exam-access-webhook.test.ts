import { describe, expect, it } from "vitest";
import { canAccessLesson, canAccessPremiumResource } from "../src/lib/access";
import { finalizeScore, gradeAutoQuestions, retriesRemaining, selectExamPaper } from "../src/lib/exam";
import { processWebhookIdempotent } from "../src/lib/webhook";
import { scoreQuiz } from "../src/lib/quiz";

describe("access control", () => {
  it("blocks paid lessons for starter-only students", () => {
    expect(canAccessLesson(["starter"], "starter")).toBe(true);
    expect(canAccessLesson(["starter"], "essentials")).toBe(false);
    expect(canAccessLesson(["essentials"], "essentials")).toBe(true);
    expect(canAccessLesson(["essentials"], "professional")).toBe(false);
    expect(canAccessLesson(["professional"], "professional")).toBe(true);
    expect(canAccessPremiumResource(["starter"])).toBe(false);
    expect(canAccessPremiumResource(["toolkit"])).toBe(true);
  });
});

describe("exam grading", () => {
  const bank = [
    { id: "1", kind: "mcq" as const, prompt: "a", choices: ["a", "b"], correctIndex: 0, marks: 3 },
    { id: "2", kind: "scenario" as const, prompt: "b", choices: ["a", "b"], correctIndex: 1, marks: 5 },
    { id: "3", kind: "written" as const, prompt: "c", marks: 10 },
  ];

  it("auto-grades objective questions and holds written work", () => {
    const graded = gradeAutoQuestions(bank, [
      { questionId: "1", selectedIndex: 0 },
      { questionId: "2", selectedIndex: 0 },
      { questionId: "3", writtenText: "answer" },
    ]);
    expect(graded.autoScore).toBe(3);
    expect(graded.writtenPending).toBe(true);
    expect(finalizeScore({ autoScore: 60, writtenScore: 10 }).passed).toBe(true);
    expect(finalizeScore({ autoScore: 50, writtenScore: 10 }).passed).toBe(false);
    expect(retriesRemaining(1)).toBe(2);
    expect(retriesRemaining(3)).toBe(0);
  });

  it("selects a randomized paper", () => {
    const paper = selectExamPaper(
      [
        ...Array.from({ length: 25 }, (_, i) => ({ id: `m${i}`, kind: "mcq" as const, prompt: "q", marks: 3, correctIndex: 0 })),
        ...Array.from({ length: 6 }, (_, i) => ({ id: `s${i}`, kind: "scenario" as const, prompt: "q", marks: 5, correctIndex: 0 })),
        ...Array.from({ length: 3 }, (_, i) => ({ id: `w${i}`, kind: "written" as const, prompt: "q", marks: 10 })),
      ],
      42,
    );
    expect(paper.filter((q) => q.kind === "mcq")).toHaveLength(20);
    expect(paper.filter((q) => q.kind === "scenario")).toHaveLength(4);
    expect(paper.filter((q) => q.kind === "written")).toHaveLength(2);
  });
});

describe("webhook idempotency", () => {
  it("runs the handler once per event id", async () => {
    const seen = new Set<string>();
    let runs = 0;
    const store = {
      has: async (id: string) => seen.has(id),
      record: async (id: string) => {
        seen.add(id);
      },
    };
    const first = await processWebhookIdempotent(store, { id: "evt_1", type: "checkout.completed" }, async () => {
      runs += 1;
    });
    const second = await processWebhookIdempotent(store, { id: "evt_1", type: "checkout.completed" }, async () => {
      runs += 1;
    });
    expect(first.duplicate).toBe(false);
    expect(second.duplicate).toBe(true);
    expect(runs).toBe(1);
  });
});

describe("course quiz", () => {
  it("recommends starter for a free-budget beginner", () => {
    const result = scoreQuiz({ stage: "idea", goal: "first-clients", time: "evenings", budget: "free" });
    expect(result.course).toBe("starter");
  });

  it("recommends professional for commercial contract goals", () => {
    const result = scoreQuiz({ stage: "commercial", goal: "contracts", time: "full-time", budget: "invest" });
    expect(result.course).toBe("professional");
  });
});
