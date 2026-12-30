// @vitest-environment jsdom
import { test, expect } from "vitest";
import { screen, fireEvent as fire } from "@testing-library/react";
test("open a ticket, refine the diagnosis, escalate and resolve", async () => {
  document.body.innerHTML = '<div id="root"></div>';
  await import("./main.tsx");
  fire.click(await screen.findByText("Error 429 on active subscription"));
  const select = await screen.findByLabelText(/Working diagnosis/);
  fire.change(select, { target: { value: "site_busy" } });
  expect(screen.getByLabelText("Draft").value).toContain("Pause new prompts");
  fire.click(screen.getByText("Escalate locally"));
  expect(screen.getByLabelText("Draft").value).toContain("Steps to reproduce");
  fire.click(screen.getByText("Mark resolved"));
  expect(screen.queryByText("Error 429 on active subscription")).toBeNull();
  fire.click(screen.getByText("New ticket"));
  fire.change(screen.getByLabelText("Subject"), {
    target: { value: "Voice input" },
  });
  fire.change(screen.getByLabelText("Customer message"), {
    target: { value: "429 site_dictation_limit" },
  });
  fire.click(screen.getByText("Analyse ticket"));
  expect(screen.getByLabelText("Draft").value).toContain("typed messages");
  fire.click(screen.getByText("Set up AI"));
  expect(screen.getByText("Check connection")).toBeTruthy();
});
