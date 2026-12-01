import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { App } from "./App";
import { projects } from "./projects";
import { career, profile } from "./profile";
import themeSource from "../public/theme.js?raw";
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});
function mount(path = "/") {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
test("home identifies the engineer, career dates and all case studies", () => {
  mount();
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    profile.name,
  );
  for (const entry of career) {
    expect(screen.getByText(entry.org)).toBeTruthy();
    expect(screen.getByText(entry.date)).toBeTruthy();
  }
  expect(screen.queryByText("Download résumé")).toBeNull();
  for (const p of projects) {
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href") === "/projects/" + p.slug),
    ).toBe(true);
  }
});
test("slugs, node IDs and relationships are consistent", () => {
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  for (const p of projects) {
    const ids = new Set(p.nodes.map((n) => n[0]));
    expect(ids.size).toBe(p.nodes.length);
    for (const [from, to] of p.edges) {
      expect(ids.has(from) && ids.has(to)).toBe(true);
    }
  }
});
test("private case study uses confirmed links only", () => {
  mount("/projects/edtech-platform-engineering");
  expect(screen.queryByRole("link", { name: /demo|repository/i })).toBeNull();
});
test("invalid slug renders recovery link", () => {
  mount("/projects/missing");
  expect(
    screen.getByRole("link", { name: "Return home" }).getAttribute("href"),
  ).toBe("/");
});
test("theme initialization and updates tolerate blocked storage", () => {
  const init = new Function(themeSource);
  localStorage.setItem("abi-portfolio-theme", "invalid");
  init();
  expect(document.documentElement.dataset.theme).toBe("dark");
  localStorage.setItem("abi-portfolio-theme", "light");
  init();
  expect(document.documentElement.dataset.theme).toBe("light");
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw Error();
  });
  init();
  expect(document.documentElement.dataset.theme).toBe("dark");
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw Error();
  });
  mount();
  fireEvent.click(screen.getByRole("button", { name: "Light theme" }));
  expect(document.documentElement.dataset.theme).toBe("light");
});
