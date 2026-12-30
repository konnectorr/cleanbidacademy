import { describe, expect, it } from "vitest";
import { markdownish } from "../src/lib/markdownish";

describe("markdownish", () => {
  it("renders headings and internal links without allowing raw HTML", () => {
    const html = markdownish("## Scope\n\nSee the [courses](/courses) page.\n\n<script>alert(1)</script>");
    expect(html).toContain("<h2>Scope</h2>");
    expect(markdownish("# Worksheet\n\n## Job facts")).toContain("<h2>Worksheet</h2>");
    expect(html).toContain('<a href="/courses">courses</a>');
    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
  });
});
