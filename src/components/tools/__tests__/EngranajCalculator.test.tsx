import { vi } from "vitest";

vi.mock("../../../services/learningService", () => ({
  fetchGearCatalog: vi.fn().mockResolvedValue({
    materials: [
      {
        id: "acero-1045",
        name: "Acero 1045",
        density: 7.85,
        yield_strength: 530,
        ultimate_strength: 625,
        hardness: 200,
      },
    ],
    applications: [
      {
        id: "general",
        name: "Uso General",
        service_factor: 1.25,
        description: "Transmisiones estándar",
      },
    ],
  }),
}));

import { render, screen, waitFor } from "@testing-library/react";
import EngranajCalculator from "../EngranajCalculator";

describe("EngranajCalculator", () => {
  it("renders loading state and loads materials and applications from service", async () => {
    render(<EngranajCalculator />);
    expect(screen.getByText(/cargando datos/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.getByText(/calculadora de engranajes/i)
      ).toBeInTheDocument();
    });
    expect(
      screen.getByRole("option", { name: "Acero 1045" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Uso General" })
    ).toBeInTheDocument();
  });
});
