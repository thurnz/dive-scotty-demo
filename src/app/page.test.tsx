import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the hero headline", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "30 years teaching SCUBA diving.",
    );
  });

  it("renders the homepage sections in mockup order", () => {
    render(<HomePage />);

    const sectionTitles = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(sectionTitles).toEqual([
      "Dive, fly, sail and fish.",
      "Scotty's Action Sports Network",
      "Choose your island.",
      "More PADI scuba diving courses",
      "We are here to help you!",
    ]);
  });

  it("gives every experience card a Learn more link", () => {
    render(<HomePage />);

    const learnMore = screen.getAllByRole("link", {
      name: /^Learn more about /,
    });
    expect(learnMore).toHaveLength(8);
  });

  it("puts Book now in the header", () => {
    render(<HomePage />);

    const header = screen.getByRole("banner");
    expect(
      within(header).getByRole("link", { name: "Book now" }),
    ).toBeInTheDocument();
  });

  it("links social profiles and keeps every image described", () => {
    render(<HomePage />);

    for (const network of ["Instagram", "Facebook", "TripAdvisor"]) {
      expect(
        screen.getAllByRole("link", { name: network }).length,
      ).toBeGreaterThan(0);
    }
    // The logo inside the home link is decorative; every other image has alt text.
    const images = screen.getAllByRole("img");
    expect(
      images.every((img) => (img.getAttribute("alt") ?? "").length > 0),
    ).toBe(true);
  });
});
