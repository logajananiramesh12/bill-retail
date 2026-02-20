import { motion } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (id: number, delta: number) => void;
  total: number;
  budget: number | null;
  onCheckout: () => void;
}

export function CartSidebar({ isOpen, onClose, cart, updateQuantity, total, budget, onCheckout }: CartSidebarProps) {
  const isOverBudget = budget ? total > budget : false;
  const percentageUsed = budget ? Math.min((total / budget) * 100, 100) : 0;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black z-40"
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-emerald-900 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="text-xl font-semibold">Your Cart</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-emerald-800 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center text-gray-400 mt-20">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 items-center">
                <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 hover:bg-white rounded-md shadow-sm transition-all"
                  >
                    <Minus className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="w-4 text-center text-sm font-medium">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 hover:bg-white rounded-md shadow-sm transition-all"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50">
          {budget && (
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Budget Usage</span>
                <span className={`font-medium ${isOverBudget ? 'text-red-600' : 'text-emerald-700'}`}>
                  {Math.round(percentageUsed)}%
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percentageUsed}%` }}
                  className={`h-full ${isOverBudget ? 'bg-red-500' : 'bg-emerald-500'}`}
                />
              </div>
              {isOverBudget && (
                <div className="flex items-center gap-2 mt-2 text-red-600 text-xs">
                  <AlertCircle className="w-4 h-4" />
                  <span>You've exceeded your budget by ₹{total - budget}</span>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between items-end mb-6">
            <span className="text-gray-500">Total</span>
            <span className="text-3xl font-bold text-gray-900">₹{total}</span>
          </div>

          <button 
            onClick={onCheckout}
            disabled={cart.length === 0}
            className="w-full py-4 bg-emerald-900 text-white rounded-xl font-semibold hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-900/20 active:scale-[0.98]"
          >
            Proceed to Checkout
          </button>
        </div>
      </motion.div>
    </>
  );
}
