import { vi } from "vitest";

vi.mock("../../../services/learningService", () => ({
  fetchMachiningData: vi.fn().mockResolvedValue({
    materials: [
      { id: "mat-1", name: "Acero 1045", hardness: 60, machinability: 70 },
    ],
    tools: [{ id: "tool-1", name: "Carburo", durability: 90, speed: 200 }],
    machines: [
      { id: "mach-1", name: "Torno CNC", efficiency: 95, precision: 98 },
    ],
  }),
}));

import { render, screen, waitFor } from "@testing-library/react";
import MecanizadoSimulator from "../MecanizadoSimulator";

describe("MecanizadoSimulator", () => {
  it("renders loading state and loads machining catalog from service", async () => {
    render(<MecanizadoSimulator />);
    expect(screen.getByText(/cargando/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.getByText(/simulador de mecanizado cnc/i)
      ).toBeInTheDocument();
    });
    expect(
      screen.getByRole("option", { name: "Acero 1045" })
    ).toBeInTheDocument();
  });
});
