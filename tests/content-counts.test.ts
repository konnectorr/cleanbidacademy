import { describe, expect, it } from "vitest";
import { BLOG_POSTS } from "../src/content/blog";
import { EXAM_BANK } from "../src/content/exam-bank";
import { ALL_LESSONS } from "../src/content/lessons";
import { MODULES } from "../src/content/modules";
import { RESOURCES } from "../src/content/resources-meta";

const LESSON_HEADINGS = [
  "## Learning objectives",
  "## Practical explanation",
  "## Worked example",
  "## Common mistakes",
  "## Business scenario",
  "## Close",
];

describe("wave 2 content counts", () => {
  it("meets lesson, exam, resource, and article targets", () => {
    expect(ALL_LESSONS.length).toBeGreaterThanOrEqual(80);
    expect(EXAM_BANK.length).toBeGreaterThanOrEqual(200);
    expect(EXAM_BANK.filter((item) => item.kind === "mcq").length).toBeGreaterThanOrEqual(150);
    expect(EXAM_BANK.filter((item) => item.kind === "scenario").length).toBeGreaterThanOrEqual(30);
    expect(EXAM_BANK.filter((item) => item.kind === "written").length).toBeGreaterThanOrEqual(20);
    expect(RESOURCES.length).toBeGreaterThanOrEqual(30);
    expect(BLOG_POSTS.length).toBeGreaterThanOrEqual(30);
  });

  it("gives every module at least five lessons", () => {
    for (const courseModule of MODULES) {
      const count = ALL_LESSONS.filter((lesson) => lesson.moduleId === courseModule.id).length;
      expect(count, courseModule.id).toBeGreaterThanOrEqual(5);
      expect(count, courseModule.id).toBeLessThanOrEqual(8);
    }
  });

  it("keeps every lesson complete", () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.body.startsWith("## Learning objectives"), lesson.id).toBe(true);
      for (const heading of LESSON_HEADINGS) {
        expect(lesson.body.includes(heading), `${lesson.id} ${heading}`).toBe(true);
      }
      expect(lesson.body.length, lesson.id).toBeGreaterThanOrEqual(4500);
      expect(lesson.assignment.length, lesson.id).toBeGreaterThan(40);
      expect(lesson.knowledgeCheck.length, lesson.id).toBe(2);
      if (lesson.sortOrder === 5) {
        expect(lesson.body.includes("## Module summary"), lesson.id).toBe(true);
      }
    }
  });

  it("keeps exam answer keys, explanations, and written rubrics", () => {
    for (const question of EXAM_BANK) {
      expect(question.explanation?.length ?? 0, question.id).toBeGreaterThan(20);
      if (question.kind === "written") {
        expect(question.rubric?.length ?? 0, question.id).toBeGreaterThan(40);
      } else {
        expect(question.choices?.length, question.id).toBe(4);
        expect(question.correctIndex, question.id).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex, question.id).toBeLessThanOrEqual(3);
      }
    }
  });

  it("labels legal resource drafts", () => {
    const drafts = RESOURCES.filter((resource) => resource.legalDraft);
    expect(drafts.length).toBeGreaterThan(0);
    for (const draft of drafts) {
      expect(draft.body).toMatch(/DRAFT/i);
    }
  });
});
