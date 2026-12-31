import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Members from "./Members";

describe("Members recruitment banner", () => {
  it("renders the recruitment link securely", () => {
    render(
      <LanguageProvider>
        <Members />
      </LanguageProvider>,
    );

    expect(screen.getByRole("heading", { name: "BLOOM WITH HIMAWARI!" })).toBeInTheDocument();

    const applyLink = screen.getByRole("link", { name: "Apply Now →" });
    expect(applyLink).toHaveAttribute(
      "href",
      "https://forms.gle/ctG6yvYR94dcLYDW8",
    );
    expect(applyLink).toHaveAttribute("target", "_blank");
    expect(applyLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
