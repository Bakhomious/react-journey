import { priceConverter } from "../utils";

export default function Cart({ cart, checkout }) {
  const total = cart.reduce(
    (sum, current) => sum + current.pizza.sizes[current.size],
    0,
  );

  return (
    <div className="cart">
      <h2>Cart</h2>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            <span className="size">{item.size}</span> -
            <span className="type">{item.pizza.name}</span> -
            <span className="price">{item.price}</span>
          </li>
        ))}
      </ul>
      <p>Total: {priceConverter(total)}</p>
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}
