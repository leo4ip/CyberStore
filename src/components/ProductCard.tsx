import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Check, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  index: number;
}

export default function ProductCard({ product, onAddToCart, onViewDetails, index }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onViewDetails(product)}
      style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
      className="cursor-pointer"
    >
      <motion.div
        className="relative h-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/8 to-white/3 backdrop-blur-xl"
        whileHover={{ rotateY: -4, rotateX: 3, scale: 1.02, y: -6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Top glow on hover */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-gradient-to-r ${product.badgeColor} text-white text-xs font-black shadow-lg`}>
            {product.badge}
          </div>
        )}

        {/* Discount */}
        {discount && (
          <div className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
            <span className="text-white text-xs font-black">-{discount}%</span>
          </div>
        )}

        {/* Image area */}
        <div className="relative h-52 bg-gradient-to-b from-white/5 to-transparent flex items-center justify-center overflow-hidden p-6">
          {/* Glow under image */}
          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 bg-cyan-500/20 rounded-full blur-2xl"
            animate={{ opacity: hovered ? 1 : 0.3, scale: hovered ? 1.3 : 1 }}
          />
          <motion.img
            src={product.image}
            alt={product.name}
            className="relative z-10 max-h-40 w-auto object-contain drop-shadow-2xl"
            animate={{ y: hovered ? -6 : 0, scale: hovered ? 1.08 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />

          {/* Quick view */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/30 rounded-full text-white text-sm font-semibold"
              animate={{ scale: hovered ? 1 : 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Eye className="w-4 h-4" />
              Подробнее
            </motion.div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">{product.category}</p>
          <h3 className="text-white font-bold text-base leading-snug mb-3 line-clamp-2">{product.name}</h3>

          {/* Specs */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.specs.slice(0, 2).map((spec, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/50 text-xs">
                {spec}
              </span>
            ))}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i < product.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`}
                />
              ))}
            </div>
            <span className="text-white/40 text-xs">({product.reviews})</span>
          </div>

          {/* Price + Add */}
          <div className="flex items-end justify-between gap-3">
            <div>
              {product.oldPrice && (
                <p className="text-white/30 text-xs line-through">{product.oldPrice.toLocaleString('ru-RU')} ₽</p>
              )}
              <p className="text-white font-black text-xl">{product.price.toLocaleString('ru-RU')} ₽</p>
            </div>
            <motion.button
              onClick={handleAdd}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                added
                  ? 'bg-green-500/20 border border-green-500/40 text-green-400'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Добавлено</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>В корзину</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Bottom glow line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
          animate={{ opacity: hovered ? 0.8 : 0 }}
        />
      </motion.div>
    </motion.div>
  );
}
