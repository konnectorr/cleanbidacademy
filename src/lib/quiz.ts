export type QuizAnswers = {
  stage: "idea" | "starting" | "operating" | "commercial";
  goal: "first-clients" | "price-profit" | "systems" | "contracts";
  time: "evenings" | "part-time" | "full-time";
  budget: "free" | "under-250" | "invest";
};

export type QuizRecommendation = {
  course: "starter" | "essentials" | "professional";
  scores: { starter: number; essentials: number; professional: number };
  reasons: string[];
};

export function scoreQuiz(answers: QuizAnswers): QuizRecommendation {
  const scores = { starter: 0, essentials: 0, professional: 0 };
  const reasons: string[] = [];

  if (answers.stage === "idea") {
    scores.starter += 3;
    reasons.push("You are still deciding whether to start, so the free Starter track is the lowest-risk first step.");
  } else if (answers.stage === "starting") {
    scores.essentials += 3;
    reasons.push("You are setting up the business, which matches the Essentials modules on foundations, pricing, and first clients.");
  } else if (answers.stage === "operating") {
    scores.essentials += 2;
    scores.professional += 2;
    reasons.push("You already operate, so Essentials can tighten pricing and systems while Professional adds hiring and contracts.");
  } else {
    scores.professional += 4;
    reasons.push("You want commercial or institutional work, which is covered in Professional modules 09–16.");
  }

  if (answers.goal === "first-clients") scores.essentials += 2;
  if (answers.goal === "price-profit") scores.essentials += 2;
  if (answers.goal === "systems") {
    scores.essentials += 1;
    scores.professional += 1;
  }
  if (answers.goal === "contracts") scores.professional += 3;

  if (answers.time === "evenings") scores.starter += 1;
  if (answers.time === "full-time") scores.professional += 1;

  if (answers.budget === "free") {
    scores.starter += 4;
    reasons.push("You asked for a free starting point. Starter does not require payment.");
  } else if (answers.budget === "under-250") {
    scores.essentials += 2;
  } else {
    scores.professional += 2;
  }

  const ranked = (Object.entries(scores) as [QuizRecommendation["course"], number][]).sort(
    (a, b) => b[1] - a[1],
  );
  return { course: ranked[0][0], scores, reasons };
}
