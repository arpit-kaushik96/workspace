import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartProvider, useCart } from "../context/AppContext";

// Test component that uses the cart
function TestCartComponent() {
  const { cart, addToCart, updateQuantity, removeFromCart, getTotal } =
    useCart();

  const testProduct = {
    id: 1,
    title: "Test Product",
    price: 19.99,
    description: "A test product",
    image: "https://example.com/test.jpg",
    category: "Test",
  };

  return (
    <div>
      <button onClick={() => addToCart(testProduct)}>Add to Cart</button>

      <div data-testid="cart-items">
        {cart.map((item) => (
          <div key={item.id} data-testid={`cart-item-${item.id}`}>
            <span>{item.title}</span>
            <span>{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              data-testid={`decrease-${item.id}`}
            >
              -
            </button>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              data-testid={`increase-${item.id}`}
            >
              +
            </button>
            <button
              onClick={() => removeFromCart(item.id)}
              data-testid={`remove-${item.id}`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div data-testid="cart-total">{getTotal().toFixed(2)}</div>
    </div>
  );
}

describe("Cart Integration Tests", () => {
  beforeEach(() => {
    // Clear any previous state
  });

  it("should add product to cart", async () => {
    render(
      <CartProvider>
        <TestCartComponent />
      </CartProvider>
    );

    const addButton = screen.getByText("Add to Cart");
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByTestId("cart-item-1")).toBeInTheDocument();
      expect(screen.getByText("Test Product")).toBeInTheDocument();
    });
  });

  it("should increase quantity when adding same product twice", async () => {
    render(
      <CartProvider>
        <TestCartComponent />
      </CartProvider>
    );

    const addButton = screen.getByText("Add to Cart");
    fireEvent.click(addButton);
    fireEvent.click(addButton);

    await waitFor(() => {
      const cartItem = screen.getByTestId("cart-item-1");
      expect(cartItem).toBeInTheDocument();
      // Check that quantity is 2
      const quantityElements = screen.getAllByText("2");
      expect(quantityElements.length).toBeGreaterThan(0);
    });
  });

  it("should update quantity when clicking increase button", async () => {
    render(
      <CartProvider>
        <TestCartComponent />
      </CartProvider>
    );

    const addButton = screen.getByText("Add to Cart");
    fireEvent.click(addButton);

    await waitFor(() => {
      const increaseButton = screen.getByTestId("increase-1");
      expect(increaseButton).toBeInTheDocument();
    });

    const increaseButton = screen.getByTestId("increase-1");
    fireEvent.click(increaseButton);

    await waitFor(() => {
      const quantityElements = screen.getAllByText("2");
      expect(quantityElements.length).toBeGreaterThan(0);
    });
  });

  it("should remove product from cart", async () => {
    render(
      <CartProvider>
        <TestCartComponent />
      </CartProvider>
    );

    const addButton = screen.getByText("Add to Cart");
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByTestId("cart-item-1")).toBeInTheDocument();
    });

    const removeButton = screen.getByTestId("remove-1");
    fireEvent.click(removeButton);

    await waitFor(() => {
      expect(screen.queryByTestId("cart-item-1")).not.toBeInTheDocument();
    });
  });

  it("should calculate correct cart total", async () => {
    render(
      <CartProvider>
        <TestCartComponent />
      </CartProvider>
    );

    const addButton = screen.getByText("Add to Cart");
    fireEvent.click(addButton);

    await waitFor(() => {
      const total = screen.getByTestId("cart-total");
      expect(total).toHaveTextContent("19.99");
    });

    const increaseButton = screen.getByTestId("increase-1");
    fireEvent.click(increaseButton);

    await waitFor(() => {
      const total = screen.getByTestId("cart-total");
      expect(total).toHaveTextContent("39.98");
    });
  });
});
