import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

import Home from "./Home";
import { TrainingProvider } from "../contexts/TrainingContext";

function renderHome() {
  return render(
    <TrainingProvider>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </TrainingProvider>
  );
}

describe("Home page", () => {
  it("renders the training question", () => {
    renderHome();

    expect(
      screen.getByText("ARE YOU TRAINING TODAY?")
    ).toBeInTheDocument();
  });

  it("displays the workout button after selecting yes", async () => {
    const user = userEvent.setup();

    renderHome();

    await user.click(
      screen.getByRole("button", { name: "YES", exact: true })
    );

    expect(
      screen.getByText("LET'S GET TO WORK")
    ).toBeInTheDocument();
  });

  it("displays recovery options after selecting no", async () => {
    const user = userEvent.setup();

    renderHome();

    await user.click(
      screen.getByRole("button", { name: "NO", exact: true })
    );

    expect(screen.getByText("REST DAY")).toBeInTheDocument();
    expect(screen.getByText("I'M INJURED")).toBeInTheDocument();
    expect(screen.getByText("SOCCER STUDY")).toBeInTheDocument();
  });

  it("allows the player to record a rest day", async () => {
    const user = userEvent.setup();

    renderHome();

    await user.click(
      screen.getByRole("button", { name: "NO", exact: true })
    );

    await user.click(
      screen.getByRole("button", { name: "REST DAY", exact: true })
    );

    expect(
      screen.getByText("RECOVERY DAY")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Your streak is protected.")
    ).toBeInTheDocument();
  });
});