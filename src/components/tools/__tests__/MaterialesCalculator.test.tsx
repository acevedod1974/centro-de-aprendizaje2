import { vi } from "vitest";

vi.mock("../../../services/learningService", () => ({
  fetchMaterialsCatalog: vi.fn().mockResolvedValue([
    {
      id: "acero-1045",
      name: "Acero 1045",
      category: "Aceros",
      density: 7.85,
      young_modulus: 205,
      yield_strength: 530,
      ultimate_strength: 625,
      elongation: 16,
      hardness: 200,
      thermal_conductivity: 49.8,
      specific_heat: 486,
      melting_point: 1520,
      cost: 2.5,
      applications: ["Ejes"],
      advantages: ["Alta resistencia"],
      disadvantages: ["Peso elevado"],
    },
    {
      id: "aluminio-6061",
      name: "Aluminio 6061",
      category: "Aleaciones Ligeras",
      density: 2.7,
      young_modulus: 68.9,
      yield_strength: 276,
      ultimate_strength: 310,
      elongation: 12,
      hardness: 95,
      thermal_conductivity: 167,
      specific_heat: 896,
      melting_point: 652,
      cost: 4.0,
      applications: ["Estructuras ligeras"],
      advantages: ["Ligero"],
      disadvantages: ["Menor módulo"],
    },
  ]),
}));

import { render, screen, waitFor } from "@testing-library/react";
import MaterialesCalculator from "../MaterialesCalculator";

describe("MaterialesCalculator", () => {
  it("renders loading state and loads materials comparison from service", async () => {
    render(<MaterialesCalculator />);
    expect(screen.getByText(/cargando materiales/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.getByText(/calculadora de propiedades de materiales/i)
      ).toBeInTheDocument();
    });
    expect(
      screen.getAllByRole("option", { name: "Acero 1045" }).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByRole("option", { name: "Aluminio 6061" }).length
    ).toBeGreaterThanOrEqual(1);
  });
});
