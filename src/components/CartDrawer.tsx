import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, Zap } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: number) => void;
  onQuantityChange: (id: number, delta: number) => void;
}

export default function CartDrawer({ isOpen, onClose, items, onRemove, onQuantityChange }: CartDrawerProps) {
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 350, damping: 35 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#07101f] border-l border-white/10 shadow-2xl z-50 flex flex-col"
          >
            {/* Glow */}
            <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg">Корзина</h2>
                  <p className="text-white/40 text-xs">{items.length} {items.length === 1 ? 'товар' : items.length < 5 ? 'товара' : 'товаров'}</p>
                </div>
              </div>
              <motion.button
                onClick={onClose}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-64 text-center"
                  >
                    <div className="text-6xl mb-4">🛒</div>
                    <p className="text-white/40 font-medium">Корзина пуста</p>
                    <p className="text-white/25 text-sm mt-1">Добавьте товары из каталога</p>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3 }}
                      className="relative flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                    >
                      {/* Image */}
                      <div className="w-20 h-20 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-cyan-400 text-xs font-semibold mb-0.5">{item.category}</p>
                        <p className="text-white font-semibold text-sm leading-snug line-clamp-2 mb-2">{item.name}</p>
                        <p className="text-white font-black">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</p>
                      </div>

                      {/* Controls */}
                      <div className="flex flex-col items-end justify-between">
                        <motion.button
                          onClick={() => onRemove(item.id)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>

                        <div className="flex items-center gap-2">
                          <motion.button
                            onClick={() => onQuantityChange(item.id, -1)}
                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Minus className="w-3 h-3" />
                          </motion.button>
                          <span className="text-white font-bold w-5 text-center text-sm">{item.quantity}</span>
                          <motion.button
                            onClick={() => onQuantityChange(item.id, 1)}
                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 font-medium">Итого:</span>
                  <span className="text-white font-black text-2xl">{total.toLocaleString('ru-RU')} ₽</span>
                </div>
                <motion.button
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/60 transition-all"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Zap className="w-5 h-5" />
                  Оформить заказ
                </motion.button>
                <motion.button
                  onClick={onClose}
                  className="w-full py-3 bg-white/5 border border-white/10 rounded-2xl text-white/60 font-semibold hover:bg-white/10 transition-all"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Продолжить покупки
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
