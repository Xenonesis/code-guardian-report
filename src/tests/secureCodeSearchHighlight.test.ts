import { describe, it, expect } from "vitest";
import { SecureCodeSearchService } from "../services/security/secureCodeSearchService";

describe("SecureCodeSearchService highlightedCode", () => {
  it("HTML-escapes raw code before it is rendered with dangerouslySetInnerHTML", async () => {
    const service = new SecureCodeSearchService();
    service.addSnippet({
      title: "xssprobe demo",
      description: "xssprobe injected snippet",
      language: "javascript",
      category: "XSS Prevention",
      securityLevel: "insecure",
      code: "<script>alert(1)</script> xssprobe",
      explanation: "xssprobe",
      tags: ["xssprobe"],
      relatedPatterns: [],
      difficulty: "beginner",
      useCase: "test",
    });

    const results = await service.searchSnippets("xssprobe");
    const result = results.find((r) => r.snippet.title === "xssprobe demo");

    expect(result).toBeDefined();
    expect(result!.highlightedCode).toBe(
      "&lt;script&gt;alert(1)&lt;/script&gt; <mark>xssprobe</mark>"
    );
  });
});
