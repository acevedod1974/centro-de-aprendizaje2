import { vi } from "vitest";

vi.mock("chart.js", () => {
  class ChartMock {
    static register = vi.fn();
  }
  return {
    Chart: ChartMock,
    LineElement: {},
    PointElement: {},
    LineController: {},
    Filler: {},
    CategoryScale: {},
    LinearScale: {},
    Title: {},
    Tooltip: {},
    Legend: {},
  };
});
vi.mock("react-chartjs-2", () => ({
  Line: () => <div data-testid="forging-chart" />,
}));
vi.mock("../../../services/learningService", () => ({
  fetchForgingData: vi.fn().mockResolvedValue({
    materials: [
      {
        id: 1,
        name: "Acero 1045",
        key: "acero",
        temp_min: 850,
        temp_max: 1200,
        resistance: 100,
      },
    ],
    processes: [
      {
        id: 1,
        name: "Forjado Libre",
        key: "libre",
        efficiency: 0.85,
        uniformity: 0.8,
      },
    ],
  }),
}));

import { render, screen, waitFor } from "@testing-library/react";
import ForjadoSimulator from "../ForjadoSimulator";

describe("ForjadoSimulator", () => {
  it("renders loading state and loads materials/processes from service", async () => {
    render(<ForjadoSimulator />);
    expect(screen.getByText(/cargando/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/simulador de forjado/i)).toBeInTheDocument();
    });
    expect(
      screen.getByRole("option", { name: "Acero 1045" })
    ).toBeInTheDocument();
  });
});
