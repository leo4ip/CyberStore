import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const contacts = [
  { icon: Phone, label: 'Телефон', value: '+7 (800) 123-45-67', sub: 'Бесплатно по России', color: 'text-cyan-400' },
  { icon: Mail, label: 'Email', value: 'hello@cyberstore.ru', sub: 'Ответим в течение часа', color: 'text-purple-400' },
  { icon: MapPin, label: 'Адрес', value: 'Москва, ул. Техническая, 42', sub: 'Шоурум и сервисный центр', color: 'text-green-400' },
  { icon: Clock, label: 'Режим работы', value: 'Пн–Вс: 9:00 – 21:00', sub: 'Без перерывов и выходных', color: 'text-orange-400' },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-[#030712] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-cyan-500/5 to-transparent rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-semibold mb-4"
          >
            <MessageCircle className="w-4 h-4" />
            Контакты
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4"
          >
            Свяжитесь{' '}
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              с нами
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            Остались вопросы? Наши эксперты помогут выбрать оптимальную конфигурацию.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Cards */}
          <div>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {contacts.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                  whileHover={{ scale: 1.03, y: -3 }}
                >
                  <c.icon className={`w-6 h-6 ${c.color} mb-3`} />
                  <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-1">{c.label}</p>
                  <p className="text-white font-bold text-sm mb-0.5">{c.value}</p>
                  <p className="text-white/30 text-xs">{c.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative h-48 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center"
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px',
                }}
              />
              <div className="relative z-10 text-center">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg shadow-cyan-500/50">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <p className="text-white/60 text-sm font-semibold">CyberStore</p>
                <p className="text-white/30 text-xs">Москва, ул. Техническая, 42</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#030712]/50" />
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
            <h3 className="text-white font-bold text-xl mb-6">Напишите нам</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2 block">Ваше имя</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Иван Иванов"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all text-sm"
                />
              </div>
              <div>
                <label className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2 block">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="ivan@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all text-sm"
                />
              </div>
              <div>
                <label className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2 block">Сообщение</label>
                <textarea
                  required
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Опишите ваш вопрос или задачу..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all text-sm resize-none"
                />
              </div>

              <motion.button
                type="submit"
                className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                  sent
                    ? 'bg-green-500/20 border border-green-500/40 text-green-400'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/60'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {sent ? (
                  '✅ Отправлено! Скоро свяжемся с вами'
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Отправить сообщение
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
