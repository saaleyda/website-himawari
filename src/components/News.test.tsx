import { fireEvent, render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import News from "./News";

describe("News", () => {
  it("expands and collapses a news article independently", () => {
    render(
      <LanguageProvider>
        <News />
      </LanguageProvider>,
    );

    const readMoreButtons = screen.getAllByRole("button", { name: "Read More" });
    const firstArticle = document.getElementById(
      readMoreButtons[0].getAttribute("aria-controls")!,
    );

    expect(firstArticle).toHaveClass("line-clamp-3");
    expect(readMoreButtons[0]).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(readMoreButtons[0]);

    expect(screen.getByRole("button", { name: "Show Less" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(firstArticle).not.toHaveClass("line-clamp-3");
    expect(readMoreButtons[1]).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(screen.getByRole("button", { name: "Show Less" }));

    expect(firstArticle).toHaveClass("line-clamp-3");
  });

  it("shows only three latest news initially and can reveal older news", () => {
    render(
      <LanguageProvider>
        <News />
      </LanguageProvider>,
    );

    expect(screen.getAllByRole("button", { name: "Read More" })).toHaveLength(3);

    fireEvent.click(screen.getByRole("button", { name: "View More News" }));

    expect(screen.getAllByRole("button", { name: "Read More" })).toHaveLength(7);
    expect(screen.getByRole("button", { name: "Show Less News" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("shows the YouTube link only after the collaboration card expands", () => {
    render(
      <LanguageProvider>
        <News />
      </LanguageProvider>,
    );

    expect(screen.queryByRole("link", { name: "Watch on YouTube →" })).not.toBeInTheDocument();

    const readMoreButtons = screen.getAllByRole("button", { name: "Read More" });
    fireEvent.click(readMoreButtons[0]);

    const videoLink = screen.getByRole("link", { name: "Watch on YouTube →" });
    expect(videoLink).toHaveAttribute(
      "href",
      "https://youtu.be/eBjLwsSOzDU?si=Umvxq8sz7HoBfmCk",
    );
    expect(videoLink).toHaveAttribute("target", "_blank");
    expect(videoLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
