import { fireEvent, render, screen } from "@testing-library/react";

import { MobileNav } from "@/components/layout/mobile-nav";
import { isActivePath, navItems } from "@/components/layout/nav-items";

let mockPathname = "/";
jest.mock("next/navigation", () => ({ usePathname: () => mockPathname }));

describe("isActivePath", () => {
  test.each([
    ["/blogs/", "/blogs/", true],
    ["/blogs/my-post/", "/blogs/", true],
    ["/courses/python/01-python-basics/", "/courses/", true],
    ["/blogger/", "/blogs/", false],
    ["/about/", "/blogs/", false],
    ["/", "/courses/", false],
  ])("%s under %s is %s", (pathname, href, expected) => {
    expect(isActivePath(pathname, href)).toBe(expected);
  });
});

describe("MobileNav", () => {
  beforeEach(() => {
    mockPathname = "/";
  });

  const open = () => fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

  test("keeps the links out of the page until the menu is opened", () => {
    render(<MobileNav />);

    expect(screen.queryByRole("link", { name: "Blog" })).not.toBeInTheDocument();
  });

  test("offers every primary link once opened, including Blog and About", () => {
    render(<MobileNav />);
    open();

    for (const { label, href } of navItems) {
      // Jest does not load next.config, so Link drops the trailing slash the real build keeps.
      const rendered = screen.getByRole("link", { name: label }).getAttribute("href");
      expect(rendered?.replace(/\/$/, "")).toBe(href.replace(/\/$/, ""));
    }
    expect(screen.getByRole("link", { name: "Blog" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
  });

  test("marks the current section", () => {
    mockPathname = "/blogs/my-post/";
    render(<MobileNav />);
    open();

    expect(screen.getByRole("link", { name: "Blog" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current");
  });

  test("closes after a link is chosen", () => {
    render(<MobileNav />);
    open();

    fireEvent.click(screen.getByRole("link", { name: "About" }));

    expect(screen.queryByRole("link", { name: "About" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });

  test("closes when the route changes without a link click, such as the back button", () => {
    const { rerender } = render(<MobileNav />);
    open();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();

    mockPathname = "/about/";
    rerender(<MobileNav />);

    expect(screen.queryByRole("link", { name: "About" })).not.toBeInTheDocument();
  });
});
