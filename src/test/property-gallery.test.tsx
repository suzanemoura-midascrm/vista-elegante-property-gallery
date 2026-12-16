import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PropertyGallery } from "@/components/property-gallery";

describe("gallery thumbnail visibility", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("scrolls the thumbnail strip to the selected photo when main arrows navigate", () => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    const scrollBy = vi.fn();
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement,
    ) {
      const name = this.getAttribute("aria-label") ?? "";
      const left = name.startsWith("Mostrar foto 6") ? 500 : 0;
      const width = name === "Escolher uma foto" ? 300 : 80;
      return {
        left,
        right: left + width,
        top: 0,
        bottom: 50,
        width,
        height: 50,
        x: left,
        y: 0,
        toJSON() {},
      };
    });
    Object.defineProperty(HTMLElement.prototype, "scrollBy", {
      configurable: true,
      value: scrollBy,
    });
    render(<PropertyGallery />);

    fireEvent.click(screen.getByRole("button", { name: "Foto anterior" }));

    expect(
      screen.getByRole("button", { name: "Mostrar foto 6: Terraço e vista panorâmica" }),
    ).toHaveAttribute("aria-current", "true");
    expect(scrollBy).toHaveBeenCalledWith({ left: 280, behavior: "instant" });
  });
});
