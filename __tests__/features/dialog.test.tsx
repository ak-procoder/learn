import { fireEvent, render, screen } from "@testing-library/react";

import { Dialog } from "@/components/ui/dialog";

function renderDialog(open: boolean, onClose = jest.fn()) {
  render(
    <Dialog open={open} onClose={onClose} title="Settings">
      <p>Dialog body</p>
    </Dialog>,
  );
  return { onClose, dialog: screen.getByRole("dialog", { hidden: true }) };
}

describe("Dialog", () => {
  test("shows its content only while open", () => {
    const { dialog } = renderDialog(true);

    expect(dialog).toHaveAttribute("open");
    expect(screen.getByText("Dialog body")).toBeInTheDocument();
  });

  test("does not render its content while closed", () => {
    const { dialog } = renderDialog(false);

    expect(dialog).not.toHaveAttribute("open");
    expect(screen.queryByText("Dialog body")).not.toBeInTheDocument();
  });

  test("reports the browser's own close, which is what Esc triggers", () => {
    const { dialog, onClose } = renderDialog(true);

    fireEvent(dialog, new Event("close"));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("closes from the close button", () => {
    const { onClose } = renderDialog(true);

    fireEvent.click(screen.getByRole("button", { name: "Close Settings" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("closes when the backdrop is clicked but not when the content is", () => {
    const { dialog, onClose } = renderDialog(true);

    fireEvent.click(screen.getByText("Dialog body"));
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(dialog);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("is labelled by its title", () => {
    const { dialog } = renderDialog(true);

    expect(dialog).toHaveAccessibleName("Settings");
  });
});
