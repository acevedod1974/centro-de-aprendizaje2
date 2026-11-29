import { vi } from "vitest";

vi.mock("../../../services/learningService", () => ({
  fetchSoldaduraQuiz: vi.fn().mockResolvedValue({
    quiz: {
      id: "quiz-soldadura",
      title: "Quiz de Soldadura",
      description: "Evaluación de procesos de soldadura",
    },
    questions: [
      {
        id: "q-1",
        question_text: "¿Qué gas se usa habitualmente en soldadura TIG?",
        options: ["Argón", "Oxígeno puro", "Hidrógeno", "Nitrógeno"],
        correct_option: 0,
        explanation: "El argón es el gas inerte principal en TIG.",
        level: "Básico",
      },
    ],
  }),
}));

import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import SoldaduraQuiz from "../SoldaduraQuiz";

describe("SoldaduraQuiz", () => {
  it("loads quiz questions from service and allows selecting an answer", async () => {
    render(<SoldaduraQuiz />);
    expect(screen.getByText(/cargando quiz/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.getByText(/¿qué gas se usa habitualmente en soldadura tig\?/i)
      ).toBeInTheDocument();
    });
    const option = screen.getByRole("button", { name: /argón/i });
    fireEvent.click(option);
    expect(option).toBeInTheDocument();
  });
});
