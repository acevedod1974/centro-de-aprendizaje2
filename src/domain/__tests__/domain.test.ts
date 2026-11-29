import { describe, it, expect } from "vitest";
import {
  calculateRpm,
  calculateFeedPerMinute,
  validateDiameter,
} from "../cuttingSpeed";
import { calculateForgingStep } from "../forging";
import { calculateMachiningDelta } from "../machining";
import { checkTolerance } from "../quality";
import { sanitizeUrl } from "../../utils/sanitizeUrl";

describe("domain/cuttingSpeed", () => {
  it("calculates RPM accurately for valid inputs", () => {
    expect(calculateRpm(100, 50)).toBe(637);
    expect(calculateRpm(200, 100)).toBe(637);
  });

  it("returns 0 for zero, negative, or non-finite values", () => {
    expect(calculateRpm(0, 50)).toBe(0);
    expect(calculateRpm(100, 0)).toBe(0);
    expect(calculateRpm(-100, 50)).toBe(0);
    expect(calculateRpm(Number.NaN, 50)).toBe(0);
  });

  it("calculates feed per minute safely", () => {
    expect(calculateFeedPerMinute(0.1, 637)).toBe(63.7);
    expect(calculateFeedPerMinute(-0.1, 637)).toBe(0);
  });

  it("validates diameter bounds", () => {
    expect(validateDiameter(50)).toBeNull();
    expect(validateDiameter(0)).toMatch(/inválido/i);
    expect(validateDiameter(-5)).toMatch(/inválido/i);
    expect(validateDiameter(1500)).toMatch(/fuera de rango/i);
  });
});

describe("domain/forging", () => {
  it("computes next forging step and cools workpiece down to ambient floor", () => {
    const next = calculateForgingStep({
      time: 0,
      deformation: 0,
      temperature: 1200,
      force: 500,
      simulationSpeed: 1,
      tempMin: 800,
      tempMax: 1200,
      resistance: 100,
      efficiency: 0.8,
    });
    expect(next.time).toBe(1);
    expect(next.deformation).toBeGreaterThan(0);
    expect(next.temperature).toBe(1198);
  });

  it("guards against zero temperature span and zero resistance", () => {
    const next = calculateForgingStep({
      time: 5,
      deformation: 99.9,
      temperature: 21,
      force: 500,
      simulationSpeed: 2,
      tempMin: 1000,
      tempMax: 1000,
      resistance: 0,
      efficiency: 1,
    });
    expect(Number.isFinite(next.deformation)).toBe(true);
    expect(next.deformation).toBeLessThanOrEqual(100);
    expect(next.temperature).toBe(20);
  });
});

describe("domain/machining", () => {
  it("computes positive material removal rate and tool wear", () => {
    const delta = calculateMachiningDelta({
      spindleSpeed: 1000,
      feedRate: 100,
      depthOfCut: 2,
      materialHardness: 50,
      toolDurability: 10,
    });
    expect(delta.mrr).toBeCloseTo((1000 * 100 * 2) / 600000);
    expect(delta.wearRate).toBeCloseTo(0.5);
  });

  it("guards against zero tool durability", () => {
    const delta = calculateMachiningDelta({
      spindleSpeed: 1000,
      feedRate: 100,
      depthOfCut: 1,
      materialHardness: 50,
      toolDurability: 0,
    });
    expect(Number.isFinite(delta.wearRate)).toBe(true);
  });
});

describe("domain/quality", () => {
  it("checks nominal +/- range tolerances", () => {
    const tol = { nominal: 25, upper: 0.05, lower: -0.05 };
    expect(checkTolerance(25.02, tol)).toBe(true);
    expect(checkTolerance(25.05, tol)).toBe(true);
    expect(checkTolerance(24.95, tol)).toBe(true);
    expect(checkTolerance(25.06, tol)).toBe(false);
  });

  it("checks max-only tolerances", () => {
    expect(checkTolerance(1.6, { max: 3.2 })).toBe(true);
    expect(checkTolerance(3.3, { max: 3.2 })).toBe(false);
    expect(checkTolerance(Number.NaN, { max: 3.2 })).toBe(false);
  });
});

describe("utils/sanitizeUrl", () => {
  it("allows https, http, and safe relative paths", () => {
    expect(sanitizeUrl("https://example.com/manual.pdf")).toBe(
      "https://example.com/manual.pdf"
    );
    expect(sanitizeUrl("http://example.com/doc")).toBe(
      "http://example.com/doc"
    );
    expect(sanitizeUrl("/herramientas/velocidad-corte")).toBe(
      "/herramientas/velocidad-corte"
    );
  });

  it("rejects javascript:, data:, protocol-relative, and empty URLs", () => {
    expect(sanitizeUrl("javascript:alert(1)")).toBeNull();
    expect(sanitizeUrl("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(sanitizeUrl("//evil.example/phish")).toBeNull();
    expect(sanitizeUrl("")).toBeNull();
    expect(sanitizeUrl(null)).toBeNull();
  });
});
