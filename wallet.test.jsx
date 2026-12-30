// @vitest-environment jsdom
import { vi, test, expect } from "vitest";
import { screen, fireEvent as fire, waitFor } from "@testing-library/react";
const send = vi.hoisted(() =>
  vi.fn(async () => [{ role: "assistant", content: "Mock draft" }]),
);
vi.mock("@tensorpass/aiconnect", () => ({
  AiConnect: class {
    state = { status: "disconnected" };
    subscribe(cb) {
      this.cb = cb;
    }
    connect() {
      this.state = { status: "connected", session: {} };
      this.cb(this.state);
    }
  },
  runConversation: send,
  finalAnswer: (r) => r[0],
}));
test("wallet double: only generate after consent and keep draft on failure", async () => {
  document.body.innerHTML = '<div id="root"></div>';
  await import("./main.tsx");
  fire.click(await screen.findByText("AI Wallet"));
  fire.change(screen.getByLabelText("Public site key"), {
    target: { value: "tpk_demo" },
  });
  fire.click(screen.getByText("Check connection"));
  fire.click(screen.getByText("Connect wallet"));
  fire.click(screen.getByLabelText("Close"));
  fire.click(screen.getByText("Error 429 on active subscription"));

  fire.click(screen.getByText("Draft with AI"));
  expect(send).not.toHaveBeenCalled();
  fire.click(screen.getByText("Cancel"));
  fire.click(screen.getByText("Draft with AI"));
  fire.click(screen.getByText("Send to AI"));
  await waitFor(() =>
    expect(screen.getByLabelText("Draft").value).toBe("Mock draft"),
  );
  fire.click(screen.getByText("Engineering"));
  fire.click(screen.getByText("Draft with AI"));
  fire.click(screen.getByText("Send to AI"));
  await waitFor(() =>
    expect(send.mock.calls.at(-1)[0].messages[0].content).toContain(
      "internal engineering escalation",
    ),
  );
  await waitFor(() =>
    expect(screen.getByLabelText("Draft").value).toBe("Mock draft"),
  );
  send.mockRejectedValueOnce(Error("offline"));
  fire.click(screen.getByText("Draft with AI"));
  fire.click(screen.getByText("Send to AI"));
  await screen.findByText(/AI request failed/);
  expect(screen.getByLabelText("Draft").value).toBe("Mock draft");
});
