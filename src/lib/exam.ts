export type ExamQuestion = {
  id: string;
  kind: "mcq" | "scenario" | "written";
  prompt: string;
  choices?: string[];
  correctIndex?: number | null;
  marks: number;
};

export type ExamAnswer = {
  questionId: string;
  selectedIndex?: number | null;
  writtenText?: string | null;
};

export function shuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let state = seed >>> 0;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function selectExamPaper(
  bank: ExamQuestion[],
  seed: number,
  counts = { mcq: 20, scenario: 4, written: 2 },
): ExamQuestion[] {
  const mcq = shuffle(
    bank.filter((q) => q.kind === "mcq"),
    seed,
  ).slice(0, counts.mcq);
  const scenario = shuffle(
    bank.filter((q) => q.kind === "scenario"),
    seed + 1,
  ).slice(0, counts.scenario);
  const written = shuffle(
    bank.filter((q) => q.kind === "written"),
    seed + 2,
  ).slice(0, counts.written);
  return [...mcq, ...scenario, ...written];
}

export function gradeAutoQuestions(
  questions: ExamQuestion[],
  answers: ExamAnswer[],
): { autoScore: number; autoMax: number; writtenPending: boolean; writtenMax: number } {
  const byId = new Map(answers.map((a) => [a.questionId, a]));
  let autoScore = 0;
  let autoMax = 0;
  let writtenMax = 0;
  let writtenPending = false;
  for (const question of questions) {
    if (question.kind === "written") {
      writtenMax += question.marks;
      writtenPending = true;
      continue;
    }
    autoMax += question.marks;
    const answer = byId.get(question.id);
    if (answer?.selectedIndex === question.correctIndex) autoScore += question.marks;
  }
  return { autoScore, autoMax, writtenPending, writtenMax };
}

export function finalizeScore(input: {
  autoScore: number;
  writtenScore: number;
  totalMarks?: number;
  passPercent?: number;
}): { total: number; passed: boolean } {
  const totalMarks = input.totalMarks ?? 100;
  const passPercent = input.passPercent ?? 70;
  const total = input.autoScore + input.writtenScore;
  return { total, passed: total >= (passPercent / 100) * totalMarks };
}

export function retriesRemaining(attemptsUsed: number, maxRetries = 2): number {
  // First attempt plus 2 retries = 3 total sittings.
  const maxAttempts = 1 + maxRetries;
  return Math.max(0, maxAttempts - attemptsUsed);
}

export function canIssueCertificate(input: {
  status: string;
  writtenPending: boolean;
  passed: boolean;
}): boolean {
  return input.status === "passed" && input.passed && !input.writtenPending;
}
