import { describe, it, expect } from "vitest";
import {
  calculateCartTotal,
  calculateCartItemCount,
  validateEmail,
  formatPrice,
} from "../utils/helpers";

describe("Cart Utilities", () => {
  describe("calculateCartTotal", () => {
    it("should return 0 for empty cart", () => {
      expect(calculateCartTotal([])).toBe(0);
    });

    it("should calculate correct total for single item", () => {
      const items = [{ id: 1, price: 19.99, quantity: 1 }];
      expect(calculateCartTotal(items)).toBe(19.99);
    });

    it("should calculate correct total for multiple items", () => {
      const items = [
        { id: 1, price: 19.99, quantity: 2 },
        { id: 2, price: 49.99, quantity: 1 },
      ];
      expect(calculateCartTotal(items)).toBeCloseTo(89.97, 2);
    });

    it("should calculate correct total with different quantities", () => {
      const items = [
        { id: 1, price: 10, quantity: 5 },
        { id: 2, price: 20, quantity: 3 },
      ];
      expect(calculateCartTotal(items)).toBe(110);
    });
  });

  describe("calculateCartItemCount", () => {
    it("should return 0 for empty cart", () => {
      expect(calculateCartItemCount([])).toBe(0);
    });

    it("should return correct count for single item", () => {
      const items = [{ id: 1, quantity: 3 }];
      expect(calculateCartItemCount(items)).toBe(3);
    });

    it("should return correct count for multiple items", () => {
      const items = [
        { id: 1, quantity: 2 },
        { id: 2, quantity: 3 },
        { id: 3, quantity: 1 },
      ];
      expect(calculateCartItemCount(items)).toBe(6);
    });
  });

  describe("validateEmail", () => {
    it("should validate correct email format", () => {
      expect(validateEmail("user@example.com")).toBe(true);
      expect(validateEmail("test.user@domain.co.uk")).toBe(true);
    });

    it("should reject invalid email format", () => {
      expect(validateEmail("invalid.email")).toBe(false);
      expect(validateEmail("@example.com")).toBe(false);
      expect(validateEmail("user@")).toBe(false);
      expect(validateEmail("user @example.com")).toBe(false);
    });
  });

  describe("formatPrice", () => {
    it("should format price to 2 decimal places", () => {
      expect(formatPrice(19.99)).toBe("19.99");
      expect(formatPrice(10)).toBe("10.00");
      expect(formatPrice(9.1)).toBe("9.10");
    });

    it("should handle string inputs", () => {
      expect(formatPrice("19.99")).toBe("19.99");
      expect(formatPrice("10")).toBe("10.00");
    });

    it("should round to 2 decimal places", () => {
      expect(formatPrice(19.995)).toBe("20.00");
      expect(formatPrice(19.994)).toBe("19.99");
    });
  });
});
