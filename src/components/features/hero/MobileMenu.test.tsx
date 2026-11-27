import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NAV_LINKS } from "@/data/site";
import { MobileMenu } from "./MobileMenu";

describe("MobileMenu", () => {
  it("is closed until the menu button is pressed", () => {
    render(<MobileMenu links={NAV_LINKS} />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("navigation", { name: "Mobile" }),
    ).not.toBeInTheDocument();

    fireEvent.click(toggle);

    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    const nav = screen.getByRole("navigation", { name: "Mobile" });
    expect(nav.querySelectorAll("a")).toHaveLength(NAV_LINKS.length);
  });

  it("offers call and WhatsApp when open", () => {
    render(<MobileMenu links={NAV_LINKS} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.getByRole("link", { name: "Call us" })).toHaveAttribute(
      "href",
      "tel:+639176312960",
    );
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/639176200336",
    );
  });

  it("closes on Escape and when a link is chosen", () => {
    render(<MobileMenu links={NAV_LINKS} />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.keyDown(screen.getByRole("button", { name: "Close menu" }), {
      key: "Escape",
    });
    expect(
      screen.getByRole("button", { name: "Open menu" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("link", { name: "Locations" }));
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
