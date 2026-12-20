import fs from "fs";
import path from "path";
import type {
  Reporter,
  FullConfig,
  Suite,
  TestCase,
  TestResult,
  FullResult,
} from "@playwright/test/reporter";

const RESULTS_DIR = path.join(__dirname, "..", "results");

interface TestEntry {
  title: string;
  file: string;
  project: string;
  status: "passed" | "failed" | "timedOut" | "skipped" | "interrupted";
  duration: number;
  error?: string;
}

export default class MarkdownReporter implements Reporter {
  private results: TestEntry[] = [];

  onTestEnd(test: TestCase, result: TestResult) {
    this.results.push({
      title: test.title,
      file: test.location.file.replace(/.*tests\//, ""),
      project: test.parent.project()?.name ?? "unknown",
      status: result.status,
      duration: result.duration,
      error: result.errors?.[0]?.message?.split("\n")[0],
    });
  }

  onEnd(result: FullResult) {
    fs.mkdirSync(RESULTS_DIR, { recursive: true });

    // Group by project
    const technical = this.results.filter((r) => r.project === "technical");
    const seo = this.results.filter((r) => r.project === "seo-audit");

    if (technical.length > 0) {
      this.writeTechnicalReport(technical);
    }

    // Write combined summary
    this.writeSummary(technical, seo, result);
  }

  private writeTechnicalReport(tests: TestEntry[]) {
    const passed = tests.filter((t) => t.status === "passed").length;
    const skipped = tests.filter((t) => t.status === "skipped").length;
    const failed = tests.length - passed - skipped;
    const allPassed = failed === 0;
    const now = new Date().toISOString().slice(0, 16).replace("T", " ");

    let md = `# Technical Audit Results\n\n`;
    md += `**Date:** ${now}  \n`;
    md += `**Result:** ${passed}/${tests.length} passed${skipped ? `, ${skipped} skipped` : ""} ${allPassed ? "\u2705" : "\u274C"}\n\n`;

    md += `| # | Test | Status | Duration |\n`;
    md += `|---|------|--------|----------|\n`;
    tests.forEach((t, i) => {
      const emoji =
        t.status === "passed"
          ? "\u2705"
          : t.status === "skipped"
            ? "\u23ED\uFE0F"
            : "\u274C";
      const dur = `${(t.duration / 1000).toFixed(1)}s`;
      md += `| ${i + 1} | ${t.title} | ${emoji} | ${dur} |\n`;
    });

    const failures = tests.filter(
      (t) => t.status !== "passed" && t.status !== "skipped",
    );
    if (failures.length > 0) {
      md += `\n## Failures\n\n`;
      for (const f of failures) {
        md += `### ${f.title}\n\n`;
        md += `- **File:** ${f.file}\n`;
        if (f.error) {
          md += `- **Error:** ${f.error}\n`;
        }
        md += `\n`;
      }
    }

    fs.writeFileSync(path.join(RESULTS_DIR, "technical-report.md"), md);
  }

  private writeSummary(
    technical: TestEntry[],
    seo: TestEntry[],
    result: FullResult,
  ) {
    const now = new Date().toISOString().slice(0, 16).replace("T", " ");
    const dur = `${(result.duration / 1000).toFixed(0)}s`;

    const count = (tests: TestEntry[], status: TestEntry["status"]) =>
      tests.filter((t) => t.status === status).length;
    const row = (label: string, tests: TestEntry[]) => {
      const passed = count(tests, "passed");
      const skipped = count(tests, "skipped");
      const failed = tests.length - passed - skipped;
      const emoji = failed === 0 ? "\u2705" : "\u274C";
      return `| ${label} ${emoji} | ${passed} | ${failed} | ${skipped} | ${tests.length} |\n`;
    };

    let md = `# Test Suite Summary\n\n`;
    md += `**Date:** ${now}  \n`;
    md += `**Duration:** ${dur}  \n`;
    md += `**Status:** ${result.status}\n\n`;

    md += `| Suite | Passed | Failed | Skipped | Total |\n`;
    md += `|-------|--------|--------|---------|-------|\n`;
    if (technical.length > 0) md += row("Technical", technical);
    if (seo.length > 0) md += row("SEO Audit", seo);

    const all = [...technical, ...seo];
    const totalPassed = count(all, "passed");
    const totalSkipped = count(all, "skipped");
    const totalFailed = all.length - totalPassed - totalSkipped;
    md += `| **Total** | **${totalPassed}** | **${totalFailed}** | **${totalSkipped}** | **${all.length}** |\n`;

    md += `\n**Details:**\n`;
    md += `- [Technical Report](technical-report.md)\n`;
    md += `- [SEO Report](seo-report.md)\n`;

    fs.writeFileSync(path.join(RESULTS_DIR, "summary.md"), md);
  }
}
