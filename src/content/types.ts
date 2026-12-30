export type KnowledgeCheck = {
  prompt: string;
  choices: string[];
  answer: number;
};

export type LessonContent = {
  id: string;
  moduleId: string;
  slug: string;
  title: string;
  minutes: number;
  accessTier: "starter" | "essentials" | "professional";
  sortOrder: number;
  body: string;
  assignment: string;
  knowledgeCheck: KnowledgeCheck[];
};

export type ExamBankItem = {
  id: string;
  courseId: "essentials" | "professional";
  kind: "mcq" | "scenario" | "written";
  prompt: string;
  choices?: string[];
  correctIndex?: number;
  marks: number;
  moduleNumber: number;
  explanation?: string;
  rubric?: string;
};
