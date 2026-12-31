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
});
