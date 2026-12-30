export type ProductId =
  | "starter"
  | "essentials"
  | "professional"
  | "toolkit"
  | "pro-tools";

export type AccessTier = "starter" | "essentials" | "professional";

const RANK: Record<AccessTier, number> = {
  starter: 1,
  essentials: 2,
  professional: 3,
};

export function highestCourseTier(products: string[]): AccessTier | null {
  if (products.includes("professional")) return "professional";
  if (products.includes("essentials")) return "essentials";
  if (products.includes("starter")) return "starter";
  return null;
}

export function canAccessLesson(products: string[], lessonTier: AccessTier): boolean {
  const have = highestCourseTier(products);
  if (!have) return false;
  return RANK[have] >= RANK[lessonTier];
}

export function canAccessPremiumResource(products: string[]): boolean {
  return products.includes("toolkit") || products.includes("professional") || products.includes("essentials");
}

export function canUseSavedTools(products: string[]): boolean {
  return products.includes("pro-tools") || products.includes("professional") || products.includes("toolkit");
}

export const STAFF_ROLES = ["owner", "admin", "instructor", "editor", "support", "finance"] as const;

export function isStaff(role: string): boolean {
  return (STAFF_ROLES as readonly string[]).includes(role);
}

export function canGradeExams(role: string): boolean {
  return role === "owner" || role === "admin" || role === "instructor";
}

export function canManageFinance(role: string): boolean {
  return role === "owner" || role === "admin" || role === "finance";
}

export function canManageContent(role: string): boolean {
  return role === "owner" || role === "admin" || role === "editor" || role === "instructor";
}
