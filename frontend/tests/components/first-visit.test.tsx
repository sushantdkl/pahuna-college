import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { FirstVisitGuide } from "@/components/guide/first-visit-guide";
import { areaFor, placeNote } from "@/lib/first-visit";

const state = vi.hoisted(() => ({ pathname: "/", role: undefined as string | undefined }));
vi.mock("next/navigation", () => ({ usePathname: () => state.pathname }));
vi.mock("@/context/AuthContext", () => ({
  useAuth: () => ({ user: state.role ? { role: state.role } : null, loading: false }),
}));

describe("which welcome opens", () => {
  test.each([
    ["/", undefined, false, "visitor"],
    ["/", "user", false, "visitor"],
    ["/", "provider", false, null],
    ["/", "admin", true, "visitor"],
    ["/hotels", undefined, false, null],
    ["/provider", "provider", false, "provider"],
    ["/provider", "user", true, null],
    ["/admin", "admin", false, "admin"],
    ["/dashboard", "admin", false, "admin"],
    ["/dashboard/users", "admin", false, null],
    ["/admin", "provider", true, null],
  ])("%s as %s (replay %s) gives %s", (path, role, replay, expected) => expect(areaFor(path, role, replay)).toBe(expected));
});

test("the note never leaves the window", () => {
  const note = { width: 336, height: 220 };
  for (const view of [{ width: 375, height: 667 }, { width: 1280, height: 720 }])
    for (const left of [0, 20, view.width / 2, view.width - 60])
      for (const top of [10, view.height / 2, view.height - 60]) {
        const at = placeNote({ top, left, width: 50, height: 40 }, note, view);
        expect(at.left).toBeGreaterThanOrEqual(12);
        expect(at.top).toBeGreaterThanOrEqual(12);
        expect(at.left + note.width).toBeLessThanOrEqual(view.width - 12);
        expect(at.top + note.height).toBeLessThanOrEqual(view.height - 12);
      }
});

// closing the browser drops cookies without an end date and keeps localStorage
const closeBrowser = () => { document.cookie = "pahuna_welcome_seen=; path=/; max-age=0"; };

describe("first visit", () => {
  beforeEach(() => {
    window.localStorage.clear();
    closeBrowser();
    state.pathname = "/";
    state.role = undefined;
    window.history.replaceState(null, "", "/");
  });

  test("a guest sees it once, and again after reopening the browser", async () => {
    const user = userEvent.setup();
    const first = render(<FirstVisitGuide />);
    expect(await screen.findByRole("heading", { name: "Welcome to Pahuna" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Skip for now" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    first.unmount();
    render(<FirstVisitGuide />);
    await new Promise((resolve) => setTimeout(resolve, 700));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    cleanup();
    closeBrowser();
    render(<FirstVisitGuide />);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  test("a signed-in visitor does not see it again after reopening the browser", async () => {
    state.role = "user";
    const first = render(<FirstVisitGuide />);
    await userEvent.setup().click(await screen.findByRole("button", { name: "Skip for now" }));
    first.unmount();
    closeBrowser();
    render(<FirstVisitGuide />);
    await new Promise((resolve) => setTimeout(resolve, 700));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  test("can be replayed with ?tour=1", async () => {
    document.cookie = "pahuna_welcome_seen=1; path=/";
    window.history.replaceState(null, "", "/?tour=1");
    render(<FirstVisitGuide />);
    expect(await screen.findByRole("heading", { name: "Welcome to Pahuna" })).toBeInTheDocument();
    expect(window.location.search).toBe("");
  });

  test("Escape closes it", async () => {
    const user = userEvent.setup();
    render(<FirstVisitGuide />);
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  test("a provider gets the provider welcome", async () => {
    state.pathname = "/provider";
    state.role = "provider";
    render(<FirstVisitGuide />);
    expect(await screen.findByRole("heading", { name: "Welcome, host" })).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole("button", { name: "Skip for now" }));
    expect(window.localStorage.getItem("pahuna.welcomeSeen.provider")).toBe("1");
  });
});
