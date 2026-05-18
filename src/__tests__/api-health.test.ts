import { describe, it, expect } from "vitest";
import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  it("returns {ok: true, time: <iso>}", async () => {
    const response = await GET();
    const body = await response.json() as Record<string, unknown>;

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(typeof body.time).toBe("string");
    expect(() => new Date(body.time as string)).not.toThrow();
    expect(new Date(body.time as string).toISOString()).toBe(body.time);
  });
});
