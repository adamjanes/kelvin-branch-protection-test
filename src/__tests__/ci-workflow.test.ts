import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

const WORKFLOW_PATH = resolve(__dirname, "../../.github/workflows/ci.yml");

describe("GitHub Actions CI workflow", () => {
  it("ci.yml exists at .github/workflows/ci.yml", () => {
    expect(existsSync(WORKFLOW_PATH)).toBe(true);
  });

  it("triggers on pull_request events", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toMatch(/pull_request/);
  });

  it("contains a lint job", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toMatch(/\blint\b/);
  });

  it("contains a typecheck job", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toMatch(/\btypecheck\b/);
  });

  it("contains a test job that runs vitest", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    // job must reference vitest or the test:run script
    expect(content).toMatch(/vitest|test:run/);
  });

  it("contains a build job", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toMatch(/\bbuild\b/);
  });

  it("jobs run on ubuntu-latest", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toMatch(/ubuntu-latest/);
  });

  it("uses pnpm for dependency installation", () => {
    const content = readFileSync(WORKFLOW_PATH, "utf-8");
    expect(content).toMatch(/pnpm/);
  });
});
