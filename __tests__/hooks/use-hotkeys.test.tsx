import { fireEvent, render, screen } from "@testing-library/react";

import { useHotkeys } from "@/hooks/use-hotkeys";

function Harness({ onNext, enabled = true }: { onNext: () => void; enabled?: boolean }) {
  useHotkeys({ arrowright: onNext, " ": onNext }, enabled);
  return (
    <div>
      <input aria-label="notes" />
      <button type="button">Action</button>
    </div>
  );
}

describe("useHotkeys", () => {
  test("runs the handler for a bound key and prevents the default", () => {
    const onNext = jest.fn();
    render(<Harness onNext={onNext} />);

    const notPrevented = fireEvent.keyDown(document.body, { key: "ArrowRight" });

    expect(onNext).toHaveBeenCalledTimes(1);
    expect(notPrevented).toBe(false);
  });

  test("ignores keys typed into form fields", () => {
    const onNext = jest.fn();
    render(<Harness onNext={onNext} />);

    fireEvent.keyDown(screen.getByLabelText("notes"), { key: "ArrowRight" });

    expect(onNext).not.toHaveBeenCalled();
  });

  test("leaves browser chords alone", () => {
    const onNext = jest.fn();
    render(<Harness onNext={onNext} />);

    fireEvent.keyDown(document.body, { key: "ArrowRight", metaKey: true });

    expect(onNext).not.toHaveBeenCalled();
  });

  test("lets Space activate a focused button instead", () => {
    const onNext = jest.fn();
    render(<Harness onNext={onNext} />);

    fireEvent.keyDown(screen.getByRole("button", { name: "Action" }), { key: " " });

    expect(onNext).not.toHaveBeenCalled();
  });

  test("does nothing while disabled", () => {
    const onNext = jest.fn();
    render(<Harness onNext={onNext} enabled={false} />);

    fireEvent.keyDown(document.body, { key: "ArrowRight" });

    expect(onNext).not.toHaveBeenCalled();
  });
});
