export type CartItem = {
  id: string;
  name: string;
  description: string; // ✅ NEW
  price: number;
  image: string;
  color?: string;
  size?: string;
  quantity: number;
};


/* 🔔 Notify app that cart changed */
function notifyCartChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("cart_updated"));
  }
}

/* 📦 Get cart */
export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

/* ➕ Add to cart */
export function addToCart(item: CartItem) {
  const cart = getCart();

  const existing = cart.find(
    (c) =>
      c.id === item.id &&
      c.color === item.color &&
      c.size === item.size
  );

  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  notifyCartChange(); // 🔔 update navbar
}

/* ❌ Clear cart */
export function clearCart() {
  localStorage.removeItem("cart");
  notifyCartChange(); // 🔔 update navbar
}

/* 🗑️ (Optional for later) Remove single item */
export function removeFromCart(index: number) {
  const cart = getCart();
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  notifyCartChange();
}

export function updateQuantity(index: number, quantity: number) {
  const cart = getCart();

  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cart_updated"));
}
