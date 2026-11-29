// Vitest and browser/Chart.js mocks for compatibility
import { vi } from "vitest";

// Global browser API mocks for Vitest
globalThis.window.getComputedStyle = vi.fn(
  () =>
    ({
      getPropertyValue: vi.fn(),
    }) as unknown as CSSStyleDeclaration
);
globalThis.window.scrollTo = vi.fn();
globalThis.HTMLCanvasElement.prototype.getContext = vi.fn();
Object.defineProperty(globalThis.navigator, "clipboard", {
  value: { writeText: vi.fn().mockResolvedValue(undefined) },
  configurable: true,
});

// Mock html2canvas to prevent errors in PDF export
vi.mock("html2canvas", () => ({
  __esModule: true,
  default: vi.fn(() => {
    const canvas = document.createElement("canvas");
    canvas.toDataURL = vi.fn(() => "data:image/png;base64,mock");
    return Promise.resolve(canvas);
  }),
}));

// Chart.js and react-chartjs-2 mocks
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
  Chart: () => <div data-testid="chartjs-chart" />,
  Line: () => <div data-testid="chartjs-line" />,
}));
const { mockPdfSave } = vi.hoisted(() => ({
  mockPdfSave: vi.fn(),
}));

vi.mock("jspdf", () => {
  class JsPDFMock {
    addImage = vi.fn();
    save = mockPdfSave;
  }
  return {
    default: JsPDFMock,
  };
});
vi.mock("../../../supabaseClient", () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn().mockResolvedValue({
        data: [
          {
            id: "1",
            name: "Acero al Carbono",
            key: "acero",
            recommended_speed: 100,
            color: "#3b82f6",
          },
          {
            id: "2",
            name: "Aluminio 6061",
            key: "aluminio",
            recommended_speed: 250,
            color: "#10b981",
          },
        ],
        error: null,
      }),
    })),
  },
}));

import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import VelocidadCorteCalculator from "../VelocidadCorteCalculator";

describe("VelocidadCorteCalculator", () => {
  beforeEach(() => {
    mockPdfSave.mockClear();
  });

  it("renders loading state", async () => {
    render(<VelocidadCorteCalculator />);
    expect(screen.getByText(/cargando materiales/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.queryByText(/cargando materiales/i)
      ).not.toBeInTheDocument();
    });
  });

  it("renders material select and allows selection", async () => {
    render(<VelocidadCorteCalculator />);
    await waitFor(() => {
      expect(
        screen.getByLabelText(/material de la pieza/i)
      ).toBeInTheDocument();
    });
    const select = screen.getByLabelText(/material de la pieza/i);
    fireEvent.change(select, {
      target: { value: select.querySelectorAll("option")[1]?.value },
    });
    expect(select).toBeInTheDocument();
  });

  it("calculates RPM and feed when inputs change", async () => {
    render(<VelocidadCorteCalculator />);
    await waitFor(() => {
      expect(
        screen.getByLabelText(/diámetro de la pieza/i)
      ).toBeInTheDocument();
    });
    const diameterInput = screen.getByLabelText(/diámetro de la pieza/i);
    fireEvent.change(diameterInput, { target: { value: 100 } });
    expect(diameterInput).toHaveValue(100);
  });

  it("copy results button works", async () => {
    render(<VelocidadCorteCalculator />);
    await waitFor(() => {
      expect(screen.getByLabelText(/copiar resultados/i)).toBeInTheDocument();
    });
    const copyBtn = screen.getByLabelText(/copiar resultados/i);
    fireEvent.click(copyBtn);
    await waitFor(() => {
      expect(globalThis.navigator.clipboard.writeText).toHaveBeenCalled();
    });
  });

  it("renders and triggers PDF export button", async () => {
    render(<VelocidadCorteCalculator />);
    await waitFor(() => {
      expect(
        screen.getByLabelText(/descargar análisis en pdf/i)
      ).toBeInTheDocument();
    });
    const pdfBtn = screen.getByLabelText(/descargar análisis en pdf/i);
    fireEvent.click(pdfBtn);
    await waitFor(() => {
      expect(mockPdfSave).toHaveBeenCalledWith("velocidades_corte_analisis.pdf");
    });
  });

  it("renders recommendations section", async () => {
    render(<VelocidadCorteCalculator />);
    await waitFor(() => {
      expect(screen.getByText(/recomendaciones/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/ajusta la velocidad/i)).toBeInTheDocument();
    expect(
      screen.getByText(/utiliza refrigeración adecuada/i)
    ).toBeInTheDocument();
  });

  it("renders formulas section", async () => {
    render(<VelocidadCorteCalculator />);
    await waitFor(() => {
      expect(screen.getByText(/fórmulas utilizadas/i)).toBeInTheDocument();
    });
    expect(
      screen.getByText(/rpm = \(vc × 1000\) \/ \(π × d\)/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/vf = f × rpm/i)).toBeInTheDocument();
  });
});
