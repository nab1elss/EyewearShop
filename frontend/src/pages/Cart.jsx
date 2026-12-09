import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { formatIDR } from '../api';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, increaseQty, decreaseQty, removeItem, grandTotal } = useCart();

  return (
    <Layout>
      <section className="px-6 md:px-16 py-20">
        <h1 className="text-4xl uppercase tracking-wider mb-12">Cart</h1>

        {items.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border">
                <thead>
                  <tr className="border-b">
                    <th className="p-3 text-left">Product</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Qty</th>
                    <th className="p-3">Total</th>
                    <th className="p-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.product_id} className="border-b">
                      <td className="p-3">{item.name}</td>
                      <td className="p-3 text-center">IDR {formatIDR(item.price)}</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => decreaseQty(item.product_id)}
                          className="px-2 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="mx-2">{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.product_id)}
                          className="px-2 cursor-pointer"
                        >
                          +
                        </button>
                      </td>
                      <td className="p-3 text-center">
                        IDR {formatIDR(item.price * item.quantity)}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => removeItem(item.product_id)}
                          className="text-red-500 cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-right mt-6 text-lg">
              <strong>Grand Total: IDR {formatIDR(grandTotal)}</strong>
            </div>

            <div className="text-right mt-6">
              <Link to="/checkout" className="border px-6 py-2 inline-block btn-hover">
                Checkout
              </Link>
            </div>
          </>
        ) : (
          <p className="text-gray-600">Your cart is empty.</p>
        )}
      </section>
    </Layout>
  );
}
