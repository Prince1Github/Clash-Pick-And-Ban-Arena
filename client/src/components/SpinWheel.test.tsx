import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { vi, describe, it, expect } from "vitest";
import SpinWheel from "./SpinWheel";

describe("SpinWheel", () => {
  it("calls onSpin when button clicked and disables while spinning", () => {
    const onSpin = vi.fn();
    const { rerender } = render(<SpinWheel onSpin={onSpin} isSpinning={false} />);

    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(onSpin).toHaveBeenCalledTimes(1);

    onSpin.mockClear();
    rerender(<SpinWheel onSpin={onSpin} isSpinning={true} />);
    const disabledButton = screen.getByRole("button");
    expect(disabledButton).toBeDisabled();
    fireEvent.click(disabledButton);
    expect(onSpin).not.toHaveBeenCalled();
  });
});
