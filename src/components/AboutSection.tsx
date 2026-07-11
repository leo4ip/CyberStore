import { motion } from 'framer-motion';
import { Award, Users, TrendingUp, HeartHandshake, Cpu, Zap, Shield, Clock } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'Оригинальные комплектующие',
    desc: 'Только сертифицированная продукция ведущих мировых брендов. Никаких подделок и серых схем.',
    color: 'from-cyan-500 to-blue-500',
    glow: 'shadow-cyan-500/25',
  },
  {
    icon: Shield,
    title: 'Гарантия 3 года',
    desc: 'Официальная гарантия на всю технику. Сервисный центр в центре города, бесплатная диагностика.',
    color: 'from-green-500 to-emerald-500',
    glow: 'shadow-green-500/25',
  },
  {
    icon: Zap,
    title: 'Экспертная сборка',
    desc: 'Команда опытных специалистов соберёт ПК по вашим требованиям. Тестирование перед отгрузкой.',
    color: 'from-purple-500 to-pink-500',
    glow: 'shadow-purple-500/25',
  },
  {
    icon: Clock,
    title: 'Поддержка 24/7',
    desc: 'Наши специалисты всегда на связи. Онлайн-консультации, удалённая настройка, техподдержка.',
    color: 'from-orange-500 to-red-500',
    glow: 'shadow-orange-500/25',
  },
];

const stats = [
  { icon: Award, value: '10+', label: 'Лет на рынке', color: 'text-cyan-400' },
  { icon: Users, value: '50 000+', label: 'Довольных клиентов', color: 'text-purple-400' },
  { icon: TrendingUp, value: '5 000+', label: 'Товаров в каталоге', color: 'text-green-400' },
  { icon: HeartHandshake, value: '99%', label: 'Рекомендуют нас', color: 'text-orange-400' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#060d1a] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute top-1/2 -left-32 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-semibold mb-4"
          >
            <HeartHandshake className="w-4 h-4" />
            О компании
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4"
          >
            Мы — команда{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              технофанатов
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            CyberStore — это не просто магазин. Это место, где живёт страсть к технологиям.
            С 2014 года мы помогаем людям строить компьютеры мечты и открывать мир цифровых возможностей.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="relative p-6 rounded-2xl bg-white/5 border border-white/10 text-center overflow-hidden group"
              whileHover={{ scale: 1.04, borderColor: 'rgba(255,255,255,0.2)' }}
              transition={{ duration: 0.2 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ transitionDelay: `${i * 0.1}s` } as React.CSSProperties}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
              <p className={`text-3xl font-black ${stat.color} mb-1`}>{stat.value}</p>
              <p className="text-white/40 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 overflow-hidden transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              {/* Glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${f.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />

              <div className="flex gap-5">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center shadow-lg ${f.glow}`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Story block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/10 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(6,182,212,0.05)_0%,_transparent_70%)]" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-black text-white mb-4">
                Наша{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">история</span>
              </h3>
              <p className="text-white/60 leading-relaxed mb-4">
                CyberStore основан в 2014 году двумя друзьями-энтузиастами, которые хотели изменить то,
                как люди покупают компьютеры. Мы начинали с небольшого шоурума и 200 позиций в каталоге.
              </p>
              <p className="text-white/60 leading-relaxed">
                Сегодня мы — один из крупнейших компьютерных магазинов региона с собственным сервисным центром,
                профессиональной командой сборщиков и лояльной программой для постоянных клиентов.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { year: '2014', text: 'Открытие первого магазина' },
                { year: '2017', text: 'Запуск интернет-магазина' },
                { year: '2020', text: 'Собственный сервисный центр' },
                { year: '2024', text: '50 000 довольных клиентов' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="p-4 rounded-xl bg-white/5 border border-white/10"
                  whileHover={{ scale: 1.04 }}
                >
                  <p className="text-cyan-400 font-black text-xl">{item.year}</p>
                  <p className="text-white/50 text-xs mt-1">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
