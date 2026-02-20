import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, Sparkles } from 'lucide-react';
import { BudgetInput } from './components/BudgetInput';
import { ProductCard } from './components/ProductCard';
import { CartSidebar } from './components/CartSidebar';
import { Invoice } from './components/Invoice';
import { useCart } from './hooks/useCart';
import { Product } from './types';

export default function App() {
  const [budget, setBudget] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [view, setView] = useState<'budget' | 'shop' | 'invoice'>('budget');
  const [orderId, setOrderId] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState('');
  
  const { cart, addToCart, updateQuantity, total, isOpen, setIsOpen, clearCart } = useCart();

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Fetch recommendations when cart changes
  useEffect(() => {
    if (cart.length > 0 && budget) {
      const timer = setTimeout(() => {
        fetch('/api/recommendations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            cartItems: cart.map(i => ({ id: i.id, name: i.name })), 
            budget, 
            currentTotal: total 
          })
        })
        .then(res => res.json())
        .then(data => {
          if (data.recommendations) {
            setRecommendations(data.recommendations);
          }
        });
      }, 1000); // Debounce
      return () => clearTimeout(timer);
    }
  }, [cart, budget, total]);

  const handleSetBudget = (amount: number) => {
    setBudget(amount);
    setView('shop');
  };

  const handleCheckout = async () => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart, total })
    });
    const data = await res.json();
    if (data.success) {
      setOrderId(data.orderId);
      setView('invoice');
      setIsOpen(false);
    }
  };

  const handleReset = () => {
    setBudget(null);
    clearCart();
    setView('budget');
    setRecommendations([]);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans text-gray-900">
      <AnimatePresence mode="wait">
        {view === 'budget' && (
          <motion.div 
            key="budget"
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0"
          >
            <BudgetInput onSetBudget={handleSetBudget} />
          </motion.div>
        )}

        {view === 'shop' && (
          <motion.div 
            key="shop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Navbar */}
            <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4">
              <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-emerald-900 rounded-lg flex items-center justify-center text-white font-bold">G</div>
                  <span className="font-semibold text-lg hidden sm:block">GroceryAI</span>
                </div>

                <div className="flex-1 max-w-md mx-4 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search products..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                  />
                </div>

                <div className="flex items-center gap-4">
                  {budget && (
                    <div className="hidden md:flex flex-col items-end text-sm">
                      <span className="text-gray-500">Budget Left</span>
                      <span className={`font-medium ${total > budget ? 'text-red-600' : 'text-emerald-700'}`}>
                        ₹{budget - total}
                      </span>
                    </div>
                  )}
                  <button 
                    onClick={() => setIsOpen(true)}
                    className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <ShoppingBag className="w-6 h-6 text-gray-700" />
                    {cart.length > 0 && (
                      <span className="absolute top-0 right-0 w-4 h-4 bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                        {cart.length}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 py-8">
              {/* Recommendations Section */}
              {recommendations.length > 0 && (
                <div className="mb-12">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-emerald-600" />
                    <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {recommendations.map(product => (
                      <ProductCard key={`rec-${product.id}`} product={product} onAdd={addToCart} />
                    ))}
                  </div>
                </div>
              )}

              {/* Main Grid */}
              <h2 className="text-xl font-bold text-gray-900 mb-6">All Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} onAdd={addToCart} />
                ))}
              </div>
            </main>

            <CartSidebar 
              isOpen={isOpen} 
              onClose={() => setIsOpen(false)} 
              cart={cart}
              updateQuantity={updateQuantity}
              total={total}
              budget={budget}
              onCheckout={handleCheckout}
            />
          </motion.div>
        )}

        {view === 'invoice' && (
          <motion.div key="invoice">
            <Invoice 
              orderId={orderId} 
              items={cart} 
              total={total} 
              onReset={handleReset} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
