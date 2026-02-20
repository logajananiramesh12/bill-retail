import { motion } from 'motion/react';
import { Check, Download, Home } from 'lucide-react';
import { CartItem } from '../types';

interface InvoiceProps {
  orderId: number;
  items: CartItem[];
  total: number;
  onReset: () => void;
}

export function Invoice({ orderId, items, total, onReset }: InvoiceProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl overflow-hidden"
      >
        <div className="bg-emerald-900 p-8 text-center text-white">
          <div className="w-16 h-16 bg-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold mb-1">Order Confirmed!</h2>
          <p className="text-emerald-200">Order #{orderId}</p>
        </div>

        <div className="p-8">
          <div className="space-y-4 mb-8">
            {items.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-gray-100 rounded text-xs flex items-center justify-center font-medium text-gray-600">
                    {item.quantity}x
                  </span>
                  <span className="text-gray-800">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center py-4 border-t-2 border-dashed border-gray-200 mb-8">
            <span className="text-lg font-medium text-gray-600">Total Paid</span>
            <span className="text-2xl font-bold text-emerald-900">₹{total}</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-xl text-gray-600 font-medium hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              PDF
            </button>
            <button 
              onClick={onReset}
              className="flex items-center justify-center gap-2 py-3 px-4 bg-emerald-900 text-white rounded-xl font-medium hover:bg-emerald-800 transition-colors"
            >
              <Home className="w-4 h-4" />
              New Order
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
