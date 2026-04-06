// Cart utility functions for testing
export function calculateCartTotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function calculateCartItemCount(items) {
  return items.reduce((count, item) => count + item.quantity, 0);
}

export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function formatPrice(price) {
  return parseFloat(price).toFixed(2);
}
