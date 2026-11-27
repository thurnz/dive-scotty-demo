import { describe, expect, it } from "vitest";
import {
  isExternalHref,
  legacyHref,
  mapsHref,
  telHref,
  whatsAppHref,
} from "./links";

describe("links", () => {
  it("builds a dialable tel: link from a formatted number", () => {
    expect(telHref("(+63) 917 631 2960")).toBe("tel:+639176312960");
  });

  it("builds a wa.me link from a formatted number", () => {
    expect(whatsAppHref("+63 917 620 0336")).toBe("https://wa.me/639176200336");
  });

  it("encodes addresses for Google Maps", () => {
    expect(mapsHref("Punta Engaño Road, Mactan")).toBe(
      "https://www.google.com/maps/search/?api=1&query=Punta%20Enga%C3%B1o%20Road%2C%20Mactan",
    );
  });

  it("resolves paths against the current site", () => {
    expect(legacyHref("./watersports/parasailing.php")).toBe(
      "https://www.divescotty.com/watersports/parasailing.php",
    );
  });

  it("detects external links", () => {
    expect(isExternalHref("https://www.divescotty.com")).toBe(true);
    expect(isExternalHref("tel:+639176312960")).toBe(true);
    expect(isExternalHref("#locations")).toBe(false);
    expect(isExternalHref("/courses")).toBe(false);
  });
});
