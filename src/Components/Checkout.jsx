import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import toast from "react-hot-toast";

export default function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    toast.success("✅ Order placed successfully!");
    clearCart();
  };

  return (
    <div className="max-w-6xl mx-auto my-10 bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="relative h-36 flex flex-col justify-center items-center text-white bg-[url('Rectangle_1@2x.png')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative text-3xl font-bold">Checkout</h1>
        <p className="relative text-sm mt-1">
          <b>
            <a href="/" className="hover:underline">Home &gt;</a>
          </b>{" "}
          Checkout
        </p>
      </div>

      <div className="flex flex-col md:flex-row p-10 gap-10">
        <div className="md:w-2/3">
          <h2 className="text-xl font-semibold mb-6 border-b pb-2">Billing Details</h2>
          <form id="checkoutForm" className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm mb-1">First Name</label>
                <input
                  type="text"
                  placeholder="First Name"
                  required
                  className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm mb-1">Last Name</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  required
                  className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1">Company Name (Optional)</label>
              <input
                type="text"
                className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Country / Region</label>
              <select
                required
                className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              >
                <option>Select Country</option>
                <option>Egypt</option>
                <option>UAE</option>
                <option>USA</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Street Address</label>
              <input
                type="text"
                required
                className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Town / City</label>
              <input
                type="text"
                required
                className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Province</label>
              <select className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400">
                <option>Choose...</option>
                <option>Cairo</option>
                <option>Alexandria</option>
                <option>Giza</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">ZIP Code</label>
              <input
                type="text"
                className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Phone</label>
              <input
                type="tel"
                required
                className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Email Address</label>
              <input
                type="email"
                required
                className="w-full h-12 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Additional Information</label>
              <textarea
                rows="3"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400"
              ></textarea>
            </div>
          </form>
        </div>

        
        <div className="md:w-1/3 bg-white p-6 rounded-xl border border-gray-200 shadow-md">
          <div className="flex justify-between font-semibold border-b border-gray-300 pb-2 mb-4">
            <span>Product</span>
            <span>Subtotal</span>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>
                  {item.title} x {item.qty}
                </span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between font-bold text-lg mt-4 border-t border-gray-300 pt-3 text-green-600">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <hr className="my-4" />

          <div className="space-y-2">
            <label className="flex items-start space-x-2">
              <input type="radio" name="payment" value="bank" defaultChecked />
              <span className="text-sm">
                Direct Bank Transfer <br />
                <small className="text-gray-500">
                  Make your payment directly into our bank account. Use your
                  Order ID as reference. Your order will not be shipped until
                  the funds clear.
                </small>
              </span>
            </label>

            <label className="flex items-center space-x-2">
              <input type="radio" name="payment" value="cod" />
              <span className="text-sm">Cash On Delivery</span>
            </label>
          </div>

          <p className="text-xs text-gray-500 my-4">
            Your personal data will be used to support your experience
            throughout this website, to manage access to your account, and for
            other purposes described in our{" "}
            <a href="#" className="font-bold text-black underline">
              privacy policy
            </a>
            .
          </p>

          <button
            onClick={handlePlaceOrder}
            className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white hover:bg-orange-600 transition transform hover:scale-105 py-3 rounded-lg font-semibold shadow-md"
          >
            <i className="fas fa-check"></i> Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
