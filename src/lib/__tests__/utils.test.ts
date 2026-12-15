import { describe, expect, test } from "bun:test";
import { cn } from "../utils";

describe("cn", () => {
  test("joins class names", () => {
    // Arrange
    const inputs = ["px-2", "py-1"];

    // Act
    const result = cn(...inputs);

    // Assert
    expect(result).toBe("px-2 py-1");
  });

  test("drops falsy and conditional values", () => {
    // Arrange
    const isActive = false;

    // Act
    const result = cn("base", isActive && "active", undefined, null, { hidden: true, flex: false });

    // Assert
    expect(result).toBe("base hidden");
  });

  test("lets later Tailwind classes override conflicting earlier ones", () => {
    // Arrange
    const inputs = ["px-2 text-sm", "px-4"];

    // Act
    const result = cn(...inputs);

    // Assert
    expect(result).toBe("text-sm px-4");
  });
});
