import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Star, Check, Shield, Truck, RotateCcw } from 'lucide-react';
import { Product } from '../types';
import { useState } from 'react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  const guarantees = [
    { icon: Shield, text: 'Официальная гарантия 3 года' },
    { icon: Truck, text: 'Доставка 1-2 рабочих дня' },
    { icon: RotateCcw, text: 'Возврат в течение 30 дней' },
  ];

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-full max-w-3xl bg-[#07101f] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Top gradient */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

              {/* Close */}
              <motion.button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/60 hover:text-white transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5" />
              </motion.button>

              <div className="grid md:grid-cols-2">
                {/* Image side */}
                <div className="relative h-64 md:h-full bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center p-10 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />
                  <motion.div
                    className="absolute w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />

                  {product.badge && (
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r ${product.badgeColor} text-white text-xs font-black shadow-lg`}>
                      {product.badge}
                    </div>
                  )}
                  {discount && (
                    <div className="absolute top-4 right-12 w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
                      <span className="text-white text-xs font-black">-{discount}%</span>
                    </div>
                  )}

                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="relative z-10 max-h-52 max-w-full object-contain drop-shadow-2xl"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>

                {/* Info side */}
                <div className="p-8 flex flex-col">
                  <p className="text-cyan-400 text-xs font-bold tracking-widest uppercase mb-2">{product.category}</p>
                  <h2 className="text-white font-black text-2xl leading-snug mb-4">{product.name}</h2>

                  {/* Rating */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < product.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`} />
                      ))}
                    </div>
                    <span className="text-white/50 text-sm">{product.reviews} отзывов</span>
                  </div>

                  {/* Specs */}
                  <div className="space-y-2 mb-6">
                    <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">Характеристики</p>
                    {product.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                        <span className="text-white/70 text-sm">{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Guarantees */}
                  <div className="space-y-2 mb-6">
                    {guarantees.map((g, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/40 text-xs">
                        <g.icon className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                        {g.text}
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="mt-auto">
                    <div className="flex items-baseline gap-3 mb-4">
                      {product.oldPrice && (
                        <span className="text-white/30 text-base line-through">{product.oldPrice.toLocaleString('ru-RU')} ₽</span>
                      )}
                      <span className="text-white font-black text-3xl">{product.price.toLocaleString('ru-RU')} ₽</span>
                    </div>

                    <motion.button
                      onClick={handleAdd}
                      className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                        added
                          ? 'bg-green-500/20 border border-green-500/40 text-green-400'
                          : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/60'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {added ? (
                        <>
                          <Check className="w-5 h-5" />
                          Добавлено в корзину!
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5" />
                          Добавить в корзину
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
