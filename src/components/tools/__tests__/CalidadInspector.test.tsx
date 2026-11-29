import { render, screen, fireEvent } from "@testing-library/react";
import CalidadInspector from "../CalidadInspector";

describe("CalidadInspector", () => {
  it("renders title and default 100% pass rate", () => {
    render(<CalidadInspector />);
    expect(
      screen.getByText(/inspector de control de calidad/i)
    ).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("updates pass rate when a measurement exceeds tolerance", () => {
    render(<CalidadInspector />);
    const inputs = screen.getAllByRole("spinbutton");
    // Diameter nominal is 25 +/- 0.05; set out of range
    fireEvent.change(inputs[0], { target: { value: "25.5" } });
    expect(screen.getByText("75%")).toBeInTheDocument();
  });
});
