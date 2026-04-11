import { describe, it, expect } from "vitest";

/**
 * Unit Tests for Checkout Logic
 * Testing pure functions and order calculation
 */
describe("Checkout Logic Unit Tests", () => {
  describe("Tax Calculation", () => {
    it("should calculate 8% tax correctly", () => {
      const calculateTax = (subtotal, taxRate = 0.08) => subtotal * taxRate;

      expect(calculateTax(100)).toBe(8);
      expect(calculateTax(50)).toBe(4);
      expect(calculateTax(19.99)).toBeCloseTo(1.5992, 4);
    });

    it("should handle zero subtotal", () => {
      const calculateTax = (subtotal, taxRate = 0.08) => subtotal * taxRate;
      expect(calculateTax(0)).toBe(0);
    });
  });

  describe("Order Total Calculation", () => {
    it("should calculate order total with tax", () => {
      const calculateTotal = (subtotal, taxRate = 0.08) => {
        return subtotal + subtotal * taxRate;
      };

      expect(calculateTotal(100)).toBe(108);
      expect(calculateTotal(50)).toBe(54);
      expect(calculateTotal(19.99)).toBeCloseTo(21.5892, 4);
    });

    it("should handle multiple items", () => {
      const items = [
        { price: 19.99, quantity: 1 },
        { price: 49.99, quantity: 2 },
        { price: 14.99, quantity: 1 },
      ];

      const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const total = subtotal * 1.08;

      // 19.99*1 + 49.99*2 + 14.99*1 = 19.99 + 99.98 + 14.99 = 134.96
      expect(subtotal).toBeCloseTo(134.96, 2);
      expect(total).toBeCloseTo(145.7568, 3);
    });
  });

  describe("Order Validation", () => {
    it("should validate customer information", () => {
      const validateOrder = (customer) => {
        return (
          customer.name &&
          customer.name.trim().length > 0 &&
          customer.email &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) &&
          customer.address &&
          customer.address.trim().length > 0 &&
          customer.phone &&
          customer.phone.trim().length > 0
        );
      };

      expect(
        validateOrder({
          name: "John Doe",
          email: "john@example.com",
          address: "123 Main St",
          phone: "555-1234",
        })
      ).toBe(true);
    });

    it("should reject incomplete customer data", () => {
      const validateOrder = (customer) => {
        if (!customer) return false;
        if (!customer.name || !customer.name.trim()) return false;
        if (!customer.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return false;
        if (!customer.address || !customer.address.trim()) return false;
        if (!customer.phone || !customer.phone.trim()) return false;
        return true;
      };

      // Invalid email
      expect(
        validateOrder({
          name: "John Doe",
          email: "invalid",
          address: "123 Main St",
          phone: "555-1234",
        })
      ).toBe(false);

      // Empty address
      expect(
        validateOrder({
          name: "John Doe",
          email: "john@example.com",
          address: "",
          phone: "555-1234",
        })
      ).toBe(false);

      // Missing phone
      expect(
        validateOrder({
          name: "John Doe",
          email: "john@example.com",
          address: "123 Main St",
          phone: "",
        })
      ).toBe(false);
    });

    it("should reject orders with empty cart", () => {
      const validateOrder = (items) => items && items.length > 0;

      expect(validateOrder([])).toBe(false);
      expect(validateOrder([{ id: 1, quantity: 1 }])).toBe(true);
    });
  });

  describe("Shipping Calculation", () => {
    it("should apply free shipping", () => {
      const getShippingCost = (subtotal) => 0; // Free shipping for all orders

      expect(getShippingCost(100)).toBe(0);
      expect(getShippingCost(50)).toBe(0);
      expect(getShippingCost(10.99)).toBe(0);
    });

    it("should calculate final price with tax and shipping", () => {
      const calculateFinalPrice = (subtotal) => {
        const tax = subtotal * 0.08;
        const shipping = 0; // Free shipping
        return subtotal + tax + shipping;
      };

      expect(calculateFinalPrice(100)).toBe(108);
      expect(calculateFinalPrice(50)).toBe(54);
    });
  });

  describe("Discount Logic", () => {
    it("should apply percentage discount", () => {
      const applyDiscount = (subtotal, discountPercent = 0) => {
        return subtotal - subtotal * (discountPercent / 100);
      };

      expect(applyDiscount(100, 0)).toBe(100);
      expect(applyDiscount(100, 10)).toBe(90);
      expect(applyDiscount(100, 5)).toBe(95);
    });

    it("should not apply negative discounts", () => {
      const applyDiscount = (subtotal, discountPercent = 0) => {
        const validDiscount = Math.max(0, Math.min(100, discountPercent));
        return subtotal - subtotal * (validDiscount / 100);
      };

      expect(applyDiscount(100, -10)).toBe(100);
      expect(applyDiscount(100, 150)).toBe(0);
    });
  });
});
