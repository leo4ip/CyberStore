import { motion } from 'framer-motion';
import { Zap, Star, Shield, Truck } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const floatingCards = [
  { icon: '🚀', label: 'RTX 4090', sub: 'от 149 990 ₽', color: 'from-purple-500/20 to-cyan-500/20', border: 'border-purple-500/30', delay: 0 },
  { icon: '⚡', label: 'i9-14900KS', sub: 'от 59 990 ₽', color: 'from-cyan-500/20 to-blue-500/20', border: 'border-cyan-500/30', delay: 0.2 },
  { icon: '🔥', label: 'DDR5 64GB', sub: 'от 29 990 ₽', color: 'from-orange-500/20 to-red-500/20', border: 'border-orange-500/30', delay: 0.4 },
];

const stats = [
  { icon: Star, label: 'Рейтинг', value: '4.9★', color: 'text-yellow-400' },
  { icon: Shield, label: 'Гарантия', value: '3 года', color: 'text-green-400' },
  { icon: Truck, label: 'Доставка', value: '1-2 дня', color: 'text-blue-400' },
  { icon: Zap, label: 'Товаров', value: '5000+', color: 'text-purple-400' },
];

export default function HeroSection({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#030712]"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="hero"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/60 via-[#030712]/30 to-[#030712]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-transparent to-[#030712]" />
      </div>

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-semibold mb-6"
            >
              <Zap className="w-4 h-4" />
              Лучшие цены на технику 2025
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none mb-6"
            >
              МОЩЬ
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                БУДУЩЕГО
              </span>
              <br />
              <span className="text-white/90">СЕГОДНЯ</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white/60 text-lg mb-8 max-w-lg leading-relaxed"
            >
              Топовые комплектующие, готовые игровые ПК и аксессуары.
              Собери систему своей мечты с экспертной поддержкой 24/7.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.button
                onClick={() => onNavigate('products')}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-white font-bold text-lg shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/60 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Смотреть товары
              </motion.button>
              <motion.button
                onClick={() => onNavigate('about')}
                className="px-8 py-4 bg-white/5 border border-white/20 rounded-2xl text-white font-bold text-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                О компании
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                  whileHover={{ scale: 1.05, borderColor: 'rgba(6,182,212,0.4)' }}
                  transition={{ duration: 0.2 }}
                >
                  <stat.icon className={`w-5 h-5 ${stat.color} mb-1`} />
                  <span className={`text-lg font-black ${stat.color}`}>{stat.value}</span>
                  <span className="text-white/40 text-xs">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right - Floating 3D Cards */}
          <div className="hidden lg:flex flex-col gap-4 items-end">
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 60, rotateY: 30 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + card.delay, type: 'spring', stiffness: 100 }}
                style={{ perspective: 1000 }}
              >
                <motion.div
                  className={`relative w-72 p-5 rounded-2xl bg-gradient-to-br ${card.color} border ${card.border} backdrop-blur-xl cursor-pointer overflow-hidden`}
                  whileHover={{ scale: 1.04, rotateY: -5, rotateX: 3 }}
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    y: { duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

                  <div className="relative flex items-center gap-4">
                    <div className="text-4xl">{card.icon}</div>
                    <div>
                      <p className="text-white font-bold text-lg leading-tight">{card.label}</p>
                      <p className="text-white/60 text-sm">{card.sub}</p>
                    </div>
                    <motion.div
                      className="ml-auto w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
                      whileHover={{ rotate: 45 }}
                    >
                      <span className="text-white text-lg">+</span>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}

            {/* Big glow card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.9 }}
              className="w-72 p-6 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 backdrop-blur-xl"
              whileHover={{ scale: 1.03 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">🖥️</span>
                <div>
                  <p className="text-white font-bold">GamePro Titan X</p>
                  <p className="text-yellow-400 text-sm font-semibold">Готовая сборка</p>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-white/40 text-xs line-through">349 990 ₽</p>
                  <p className="text-white font-black text-2xl">299 990 ₽</p>
                </div>
                <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-xs font-bold text-white">−14%</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Прокрути вниз</span>
        <motion.div
          className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center pt-1.5"
        >
          <motion.div
            className="w-1.5 h-3 bg-cyan-400 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
