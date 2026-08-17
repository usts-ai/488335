import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la marque OREA", () => {
  render(<App />);
  expect(screen.getAllByText(/OREA/i).length).toBeGreaterThan(0);
});
