import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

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

    expect(screen.queryByLabelText("Escolher uma foto")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Ver galeria" }));
    fireEvent.click(screen.getByRole("button", { name: "Foto anterior na tela cheia" }));

    expect(
      screen.getByRole("button", { name: "Mostrar foto 6: Terraço e vista panorâmica" }),
    ).toHaveAttribute("aria-current", "true");
    expect(scrollBy).toHaveBeenCalledWith({ left: 280, behavior: "instant" });
  });
});

describe("available property media", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it.each([
    { props: {}, labels: ["6 fotos"] },
    { props: { videoSrc: "/test-property.mp4" }, labels: ["6 fotos", "Vídeo"] },
    {
      props: { videoEmbedSrc: "https://www.youtube.com/embed/-Da6DDMDuXE?start=22" },
      labels: ["6 fotos", "Vídeo"],
    },
    { props: { tourUrl: "about:blank" }, labels: ["6 fotos", "Tour virtual"] },
    {
      props: { videoSrc: "/test-property.mp4", tourUrl: "about:blank" },
      labels: ["6 fotos", "Vídeo", "Tour virtual"],
    },
  ])("offers only available media: $labels", ({ props, labels }) => {
    render(<PropertyGallery {...props} />);
    const selector = within(screen.getByRole("group", { name: "Tipo de mídia" }));
    expect(selector.getAllByRole("button").map((button) => button.textContent)).toEqual(labels);
  });

  it("mounts the YouTube video only when selected and preserves its 22-second start without autoplay", () => {
    render(
      <PropertyGallery
        videoEmbedSrc="https://www.youtube.com/embed/-Da6DDMDuXE?start=22"
        tourUrl="about:blank"
      />,
    );
    expect(screen.queryByTitle("Vídeo do imóvel")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /^Vídeo$/ }));
    expect(screen.getByTitle("Vídeo do imóvel")).toHaveAttribute(
      "src",
      "https://www.youtube.com/embed/-Da6DDMDuXE?start=22",
    );
    expect(
      screen.queryByRole("button", { name: "Mostrar foto 1: Fachada e área externa" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /^Tour virtual$/ }));
    expect(screen.queryByTitle("Vídeo do imóvel")).toBeNull();
    expect(screen.getByTitle("Tour virtual do imóvel")).toBeInTheDocument();
  });

  it("does not autoplay video and only shows thumbnails for photos", () => {
    const { container } = render(
      <PropertyGallery videoSrc="/test-property.mp4" tourUrl="about:blank" />,
    );
    fireEvent.click(screen.getByRole("button", { name: /^Vídeo$/ }));
    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video?.autoplay).toBe(false);
    expect(video?.controls).toBe(true);
    expect(
      screen.queryByRole("button", { name: "Mostrar foto 1: Fachada e área externa" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /^Tour virtual$/ }));
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByTitle("Tour virtual do imóvel")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^6 fotos$/ }));
    expect(screen.queryByTitle("Tour virtual do imóvel")).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Mostrar foto 1: Fachada e área externa" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Ver galeria" }));
    expect(
      screen.getByRole("button", { name: "Mostrar foto 1: Fachada e área externa" }),
    ).toBeInTheDocument();
  });
});
