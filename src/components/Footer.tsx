import { motion } from 'framer-motion';
import { Cpu, Globe, Send, Hash, Play } from 'lucide-react';

const links = {
  Каталог: ['Видеокарты', 'Процессоры', 'Оперативная память', 'Материнские платы', 'Накопители', 'Готовые ПК'],
  Компания: ['О нас', 'Блог', 'Вакансии', 'Партнёры', 'Пресса'],
  Поддержка: ['FAQ', 'Доставка и оплата', 'Возврат товара', 'Гарантия', 'Сервисный центр'],
};

const socials = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: Send, href: '#', label: 'Telegram' },
  { icon: Hash, href: '#', label: 'VK' },
  { icon: Play, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[#020810] border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 left-1/4 w-64 h-32 bg-cyan-500/3 rounded-full blur-3xl" />
      <div className="absolute top-0 right-1/4 w-64 h-32 bg-purple-500/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-white font-black text-lg tracking-wider">CYBER</span>
                <span className="text-cyan-400 font-bold text-xs tracking-[0.3em] block leading-none">STORE</span>
              </div>
            </div>
            <p className="text-white/30 text-sm leading-relaxed mb-5">
              Лучший выбор компьютерной техники и комплектующих. Собираем ПК мечты с 2014 года.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={s.label}
                >
                  <s.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm mb-4 tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <motion.a
                      href="#"
                      className="text-white/30 text-sm hover:text-white/70 transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-sm">© 2024 CyberStore. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="text-white/20 text-sm hover:text-white/50 transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-white/20 text-sm hover:text-white/50 transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
