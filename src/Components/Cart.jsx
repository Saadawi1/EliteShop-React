import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-gray-50 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">🛒 Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500 py-10 text-lg">Your cart is empty.</p>
      ) : (
        <>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                <tr>
                  <th className="px-16 py-3">Image</th>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Qty</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                    <td className="p-4">
                      <img src={item.thumbnail} alt={item.title} className="w-16 md:w-32 rounded-lg" />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{item.title}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-4">
  <button
    onClick={() => updateQuantity(item.id, item.qty - 1)}
    disabled={item.qty <= 1}
    className="flex items-center justify-center w-10 h-10 text-lg font-bold text-gray-700 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
  >
    -
  </button>

  <input
    type="text"
    value={item.qty}
    readOnly
    className="w-16 h-10 text-lg font-semibold text-center border rounded-lg"
  />

  <button
    onClick={() => updateQuantity(item.id, item.qty + 1)}
    className="flex items-center justify-center w-10 h-10 text-lg font-bold text-gray-700 bg-gray-200 rounded-full hover:bg-gray-300"
  >
    +
  </button>
</div>

                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">${item.price * item.qty}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-md">
            <p className="text-lg font-semibold text-gray-800">
              Total: <span className="text-orange-500">${totalPrice.toFixed(2)}</span>
            </p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <button
                onClick={clearCart}
                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
              >
                Clear Cart
              </button>
              <Link to='/checkout' className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600">
                Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
