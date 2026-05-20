export default function PayPalCheckoutPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md space-y-6">
        <h1 className="text-3xl font-bold text-center">Simple Checkout</h1>

        {/* Cash Text Box */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Enter Amount
          </label>
          <input
            type="text"
            placeholder="Enter cash amount"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* PayPal Checkout Button */}
        <button
          onClick={() =>
            window.open('https://www.paypal.com/checkoutnow', '_blank')
          }
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-2xl transition"
        >
          Checkout with PayPal
        </button>

        <p className="text-center text-gray-500 text-sm">
          Secure payment powered by PayPal.
        </p>
      </div>
    </div>
  );
}
