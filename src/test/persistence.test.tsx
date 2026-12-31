import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useEffect } from "react";
import { CartProvider, useCart } from "@/contexts/CartContext";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";

const CartHarness = () => {
  const { items, addItem } = useCart();

  useEffect(() => {
    if (items.length === 0) {
      addItem({
        id: "jersey-M",
        name: "Jersey",
        price: 175000,
        quantity: 1,
        size: "M",
        image: "/merch/jersey.gif",
      });
    }
  }, [addItem, items.length]);

  return null;
};

const PreferenceHarness = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <span>{language}</span>
      <span>{theme}</span>
      <button onClick={() => setLanguage("JP")}>Set Japanese</button>
      <button onClick={toggleTheme}>Toggle theme</button>
    </div>
  );
};

describe("local persistence", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("restores cart items after remount", async () => {
    const firstRender = render(
      <CartProvider>
        <CartHarness />
      </CartProvider>,
    );

    await waitFor(() => {
      expect(window.localStorage.getItem("himawari-cart")).toContain("Jersey");
    });

    firstRender.unmount();

    const StoredCart = () => {
      const { items } = useCart();
      return <span>{items[0]?.name}</span>;
    };

    render(
      <CartProvider>
        <StoredCart />
      </CartProvider>,
    );

    expect(await screen.findByText("Jersey")).toBeInTheDocument();
  });

  it("persists language and theme selections", async () => {
    render(
      <ThemeProvider>
        <LanguageProvider>
          <PreferenceHarness />
        </LanguageProvider>
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Set Japanese" }));
    fireEvent.click(screen.getByRole("button", { name: "Toggle theme" }));

    await waitFor(() => {
      expect(window.localStorage.getItem("himawari-language")).toBe("JP");
      expect(window.localStorage.getItem("himawari-theme")).toBe("dark");
    });

    expect(screen.getByText("JP")).toBeInTheDocument();
  });

  it("ignores legacy cart items for graduated members", () => {
    window.localStorage.setItem(
      "himawari-cart",
      JSON.stringify([
        {
          id: "keychain-AZZA",
          name: "Keychain",
          price: 15000,
          quantity: 1,
          member: "AZZA",
          image: "/merch/keychains/AZZA.png",
        },
        {
          id: "keychain-NYNA",
          name: "Keychain",
          price: 15000,
          quantity: 1,
          member: "NYNA",
          image: "/merch/keychains/NYNA.png",
        },
      ]),
    );

    const StoredCart = () => {
      const { items } = useCart();
      return (
        <div>
          {items.map((item) => (
            <span key={item.id}>{item.member}</span>
          ))}
        </div>
      );
    };

    render(
      <CartProvider>
        <StoredCart />
      </CartProvider>,
    );

    expect(screen.getByText("NYNA")).toBeInTheDocument();
    expect(screen.queryByText("AZZA")).not.toBeInTheDocument();
  });
});
