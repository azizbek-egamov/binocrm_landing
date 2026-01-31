import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DemoRequestModal from './components/DemoRequestModal';
import StatCounter from './components/StatCounter';

const InvestorRelations = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [investorMode, setInvestorMode] = useState(false);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const pageTransition = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { duration: 0.5, ease: "easeInOut" }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white overflow-x-hidden min-h-screen">
      {/* Demo Request Modal */}
      <DemoRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Investor Mode Toggle */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setInvestorMode(!investorMode)}
        className="fixed bottom-8 right-8 z-[60] flex items-center gap-2 px-6 py-3 bg-primary text-background-dark font-bold rounded-full shadow-2xl hover:bg-primary-dark transition-all group"
      >
        <span className="material-symbols-outlined transition-transform group-hover:rotate-12">
          {investorMode ? 'visibility' : 'finance_chip'}
        </span>
        <span>{investorMode ? 'Umumiy ko\'rinish' : 'Investorlar rejimi'}</span>
      </motion.button>

      {/* Navigation */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="sticky top-0 z-50 w-full border-b border-solid border-slate-200 dark:border-border-dark bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm"
      >
        <div className="px-4 md:px-10 py-3 flex items-center justify-between max-w-[1440px] mx-auto">
          <div className="flex items-center gap-4 text-slate-900 dark:text-white cursor-pointer" onClick={() => { setInvestorMode(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="size-8 flex items-center justify-center rounded bg-primary/20 text-primary"
            >
              <span className="material-symbols-outlined text-2xl">apartment</span>
            </motion.div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">BinoCRM</h2>
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-9">
              <motion.a whileHover={{ scale: 1.05 }} className="text-sm font-medium leading-normal hover:text-primary transition-colors cursor-pointer" onClick={() => !investorMode ? document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) : setInvestorMode(false)}>Mahsulot</motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="text-sm font-medium leading-normal hover:text-primary transition-colors"
                onClick={() => {
                  setInvestorMode(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Investorlar
              </motion.button>
              <motion.a whileHover={{ scale: 1.05 }} className="text-sm font-medium leading-normal hover:text-primary transition-colors cursor-pointer" onClick={() => document.getElementById('privacy')?.scrollIntoView({ behavior: 'smooth' })}>Xavfsizlik</motion.a>
              <motion.a whileHover={{ scale: 1.05 }} className="text-sm font-medium leading-normal hover:text-primary transition-colors cursor-pointer" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Aloqa</motion.a>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary-dark transition-colors"
            >
              <span className="truncate">Demo so'rash</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {investorMode ? (
          <motion.main
            key="investor-content"
            {...pageTransition}
            className="flex flex-col items-center w-full bg-slate-50 dark:bg-background-dark"
          >
            {/* Investor Hero */}
            <div className="w-full max-w-[1200px] px-4 md:px-10 py-16 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider mb-8"
              >
                <span className="material-symbols-outlined">insights</span>
                Investorlar uchun maxsus ko'rinish
              </motion.div>
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                Qurilish bozorini <span className="text-primary text-glow">raqamlashtirish</span>
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12">
                BinoCRM — bu shunchaki dastur emas, bu qurilish sohasidagi barcha moliyaviy va operatsion yo'qotishlarni bartaraf etuvchi ekotizim.
              </p>
            </div>

            {/* Investor Brief Sections */}
            <div className="w-full max-w-[1200px] px-4 md:px-10 pb-20 space-y-32">
              {/* Muammo & Yechim */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-2xl bg-red-500/5 border border-red-500/10"
                >
                  <span className="material-symbols-outlined text-4xl text-red-500 mb-4">error</span>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Muammo</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic">
                    "Qurilish loyihalarida o'rtacha 30% dan ortiq mablag' tartibsizlik va nazorat yo'qligi sababli yo'qotiladi. Ma'lumotlar tarqoq, hisobotlar kechikadi."
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-2xl bg-green-500/5 border border-green-500/10"
                >
                  <span className="material-symbols-outlined text-4xl text-green-500 mb-4">check_circle</span>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Yechim</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    BinoCRM barcha jarayonlarni yagona tizimga birlashtiradi. Har bir g'isht, har bir tiyin va har bir mijoz to'liq nazorat ostida.
                  </p>
                </motion.div>
              </div>

              {/* Imkoniyat & Daromad */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-4xl">trending_up</span>
                    Bozordagi imkoniyat
                  </h3>
                  <div className="space-y-4">
                    <p className="text-slate-600 dark:text-slate-400">
                      O'zbekistonda qurilish sohasi har yili 15-20% ga o'smoqda. Lekin loyihalarni boshqarish hali ham eski uslubda qolgan.
                    </p>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                          <div className="size-2 rounded-full bg-primary"></div>
                        </div>
                        <span className="text-slate-700 dark:text-slate-300">Yillik qurilish hajmi: $10B+</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                          <div className="size-2 rounded-full bg-primary"></div>
                        </div>
                        <span className="text-slate-700 dark:text-slate-300">Raqamlashtirish darajasi: {"<"} 5%</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-2xl bg-surface-dark border border-border-dark shadow-2xl"
                >
                  <h3 className="text-2xl font-bold mb-6 text-white">Biznes Model</h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-slate-300 text-sm">SaaS Obuna</span>
                      <span className="text-primary font-bold">Har bir obyekt uchun</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-slate-300 text-sm">Enterprise</span>
                      <span className="text-primary font-bold">Maxsus yechimlar</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-slate-300 text-sm">Retention Rate</span>
                      <span className="text-green-400 font-bold">95%+</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Professional Jamoa Section - Commented out
              <div className="text-center pt-20">
                <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-white">Professional Jamoa</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  {[
                    { role: 'Product Lead', desc: 'Qurilish sohasi bo\'yicha 10 yillik tajriba' },
                    { role: 'Tech Lead', desc: 'Senior Software Architect' },
                    { role: 'BizDev', desc: 'Moliyaviy strategiya va bozor tahlili' }
                  ].map((member, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -8 }}
                      className="p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark"
                    >
                      <div className="size-16 rounded-full bg-slate-200 dark:bg-slate-700 mx-auto mb-4 flex items-center justify-center">
                        <span className="material-symbols-outlined text-3xl">person</span>
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{member.role}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{member.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              */}

              {/* Stats for Investors */}
              <div className="w-full bg-surface-dark py-16 rounded-3xl border border-border-dark overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="material-symbols-outlined text-9xl">finance</span>
                </div>
                <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
                  <StatCounter end={35} suffix="%" label="Avg. Cost Saving" />
                  <StatCounter end={2.5} suffix="x" label="Year 1 ROI" />
                  <StatCounter end={500} suffix="+" label="Units Managed" />
                  <StatCounter end={100} suffix="%" label="Data Security" />
                </div>
              </div>

              {/* Final CTA for Investors */}
              <div className="text-center py-20 bg-primary/5 rounded-3xl border border-primary/10">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">Kelajak quruvchilariga qo'shiling</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
                  Biz qurilish sohasining raqamli infratuzilmasini qurmoqdamiz. Batafsil ma'lumotlar va investitsiya paketlari uchun bog'laning.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-10 py-4 bg-primary text-background-dark font-bold rounded-xl shadow-lg hover:scale-105 transition-all"
                  >
                    Pitch Deck'ni yuklab olish
                  </button>
                  <button
                    className="px-10 py-4 border border-slate-300 dark:border-border-dark text-slate-700 dark:text-white font-bold rounded-xl hover:bg-white/10 transition-all"
                  >
                    Uchrashuv belgilash
                  </button>
                </div>
              </div>
            </div>
          </motion.main>
        ) : (
          <motion.main
            key="public-content"
            {...pageTransition}
            className="flex flex-col items-center w-full"
          >
            {/* Hero Section */}
            <div className="w-full max-w-[1440px] px-4 md:px-10 py-5">
              <div className="@container">
                <div
                  className="flex min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-8 relative overflow-hidden"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(15, 15, 15, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA50jXkriEbuEdxF372VXz3Tpk5i_VCfpBLY90O5eQIZbk3SBq3XTPUUBq_iHZF8Lfw2dyqKN1j6a4w4gtqTa8JIuyUz-WEibQnCNhDzPzOCP1kpxoQt9-CNmOVGl7uw1F7WkUvRNeJf2fpOquC1UK1j2951ublckY9ZmueL_72PQ1HlIe6BepLkGtMVhWMDkCY0-rdWxN4aRUaKp_l1ksjMKonkkCYaYVb1h-BvE_011ZUlr_P5naBbZsJiafsxMcNssL12CM2WPQI")'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-60"></div>
                  <div className="relative z-10 flex flex-col gap-6 text-center max-w-[800px]">
                    {/* Badges with staggered animation */}
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="flex flex-wrap items-center justify-center gap-3"
                    >
                      <motion.span
                        variants={fadeInUp}
                        className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider backdrop-blur-sm"
                      >
                        Qurilish kelajagi
                      </motion.span>
                      <motion.span
                        variants={fadeInUp}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wider backdrop-blur-sm"
                      >
                        <motion.span
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.7, 1, 0.7]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="material-symbols-outlined text-sm"
                        >
                          lock
                        </motion.span>
                        Faqat ruxsat bilan kirish
                      </motion.span>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                      className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tighter"
                    >
                      BinoCRM — Qurilish kompaniyalari uchun <span className="text-primary text-glow">yopiq boshqaruv tizimi</span>
                    </motion.h1>

                    {/* Tagline */}
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
                      className="text-slate-200 text-lg md:text-xl font-normal leading-relaxed max-w-[640px] mx-auto"
                    >
                      Qurilishdagi barcha jarayonlar — sotuv, to'lov, mijozlar va hisobotlar — bitta xavfsiz platformada.
                    </motion.h2>

                    {/* CTA Buttons */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                      className="flex flex-col sm:flex-row gap-4 justify-center mt-4"
                    >
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsModalOpen(true)}
                        className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
                      >
                        <span className="truncate">Demo so'rash</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setInvestorMode(true)}
                        className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-white/10 text-white border border-white/20 backdrop-blur-md text-base font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-all"
                      >
                        <span className="truncate">Investorlar uchun</span>
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section Header */}
            <motion.div
              id="features"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-[960px] px-4 pt-16 pb-8 text-center"
            >
              <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-4">
                BinoCRM nimalar qila oladi?
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg max-w-[600px] mx-auto">
                Qurilish sohasi uchun maxsus ishlab chiqilgan. Platformamiz sizga tezroq, osonroq va samaraliroq ishlash imkonini beradi.
              </p>
            </motion.div>

            {/* Feature Section */}
            <div className="w-full max-w-[1200px] px-4 md:px-10 pb-20">
              <div className="flex flex-col gap-16">
                {/* Feature 1 - Qurilish obyektlari */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
                >
                  <div className="order-2 md:order-1 flex flex-col gap-4">
                    <motion.div
                      whileHover={{ rotate: 6, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2"
                    >
                      <span className="material-symbols-outlined text-3xl">apartment</span>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Qurilish obyektlarini boshqarish</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                      Binolar, kvartiralar, sotilgan va bo'sh holatlarni to'liq nazorat qilish. Har bir obyekt haqida to'liq ma'lumot bir joyda.
                    </p>
                    <motion.ul
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex flex-col gap-3 mt-2"
                    >
                      {['Binolar va kvartiralar bazasi', 'Sotilgan va bo\'sh xonadonlar nazorati', 'Narxlar va chegirmalar boshqaruvi'].map((item, i) => (
                        <motion.li key={i} variants={fadeInUp} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                          <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                    transition={{ duration: 0.3 }}
                    className="order-1 md:order-2 rounded-xl overflow-hidden shadow-2xl bg-surface-dark border border-border-dark aspect-video relative group"
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBUAEHIThlc5kMQBlwq60EgdtGqPgSBnHldHZu8Daep_Aj3HBiw_HgxABbVX2g-o2BTFBdk4Mpq0NoyBUMM3JUenOdHCl_ba8B1JqJyHIK37lf3s1UkZG1rO0px0n2kxbCeEQ1aofZUIOkbli6xCEDOojAbJ8Jw4ZFpYnIo2_RSLjtceXkzP0jmMIt63GhVogAhlNjMg9cIz_tJvW-dO9yzAamHAjQ5yZDRi47lSqw83CIb5833cWw7GmYTNk1Fb_EiOmGkZERzlVDn")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                  </motion.div>
                </motion.div>

                {/* Feature 2 - Mijozlar va sotuvlar */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
                >
                  <motion.div
                    whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                    transition={{ duration: 0.3 }}
                    className="order-1 rounded-xl overflow-hidden shadow-2xl bg-surface-dark border border-border-dark aspect-video relative group"
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCTquiqsqBF2DVF0U3sigMqW1ZAVmdV2QFHGgfq_ugvAIfmEbskxZA0RSA6HS8Hn8AWIAZgZ9uEyefPgMqrNeLrnHcBASfRxJ8IiUuntT9v6UFDxxh-4222aVEDpU4G013yIA0hpsd1wlOd3x_tUJkUtE2LHZYCCadXTVcAB3BnLsgrKMuaFG16Pl2x2vMvEmbIKRYwwp4E931_5Nn8M8pgmZPWdEJ1LaZkVjKFPa3S1e4r9x7GQ5L69astJGUvAjo-Q-yk7CPmTdoD")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                  </motion.div>
                  <div className="order-2 flex flex-col gap-4">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2"
                    >
                      <span className="material-symbols-outlined text-3xl">groups</span>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Mijozlar va sotuvlar</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                      Har bir mijozning tarixi, qiziqishi va sotuv bosqichlari saqlanadi. CRM tizimi orqali barcha muloqotlarni kuzatib boring.
                    </p>
                    <motion.ul
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex flex-col gap-3 mt-2"
                    >
                      {['Mijozlar bazasi va tarixlari', 'Sotuv voronkasi va bosqichlar', 'Avtomatik eslatmalar va vazifalar'].map((item, i) => (
                        <motion.li key={i} variants={fadeInUp} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                          <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </motion.div>

                {/* Feature 3 - To'lov nazorati */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
                >
                  <div className="order-2 md:order-1 flex flex-col gap-4">
                    <motion.div
                      whileHover={{ rotate: 6, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2"
                    >
                      <span className="material-symbols-outlined text-3xl">payments</span>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">To'lov nazorati</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                      To'lov jadvali, qarzdorlik va avtomatik eslatmalar. Moliyaviy jarayonlarni to'liq nazorat qiling va hisobotlar oling.
                    </p>
                    <motion.ul
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex flex-col gap-3 mt-2"
                    >
                      {['To\'lov jadvallari va eslatmalar', 'Qarzdorlik va to\'lovlar tarixlari', 'Moliyaviy hisobotlar'].map((item, i) => (
                        <motion.li key={i} variants={fadeInUp} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                          <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                    transition={{ duration: 0.3 }}
                    className="order-1 md:order-2 rounded-xl overflow-hidden shadow-2xl bg-surface-dark border border-border-dark aspect-video relative group"
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCxJ0lx7gyx0LuOwMgt2yqy1o20piqHeiNEEeKyHErixPIB4ONx8BPQ5bo8Y3uxYLQLCcFxn3wITubnDar0F_VK89Tw8Z4J_xShGeDaXTSTm9eMeNd2Fjec3yxX60R8dltTXwsgjVVv8wpvepcpiGzg-xRq5zRiKJ27-SQaLX66o5eE-68arTAN53NuBrpz2XjPGGW3Jk7vfAB2m5RitT3LZucKJZ6u2uRiQGaVqFTxmc6PjqenardlLDlrfSnffFCv-g9k9vZpIgiM")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                  </motion.div>
                </motion.div>

                {/* Feature 4 - Telefon suhbatlari */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
                >
                  <motion.div
                    whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                    transition={{ duration: 0.3 }}
                    className="order-1 rounded-xl overflow-hidden shadow-2xl bg-surface-dark border border-border-dark aspect-video relative group"
                    style={{
                      backgroundImage: 'url("https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&auto=format&fit=crop")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                  </motion.div>
                  <div className="order-2 flex flex-col gap-4">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2"
                    >
                      <span className="material-symbols-outlined text-3xl">call</span>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Telefon suhbatlari</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                      Mijozlar bilan bo'lgan qo'ng'iroqlar yozib olinadi va xavfsiz saqlanadi. Har qanday vaqtda eshitib chiqish mumkin.
                    </p>
                    <motion.ul
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex flex-col gap-3 mt-2"
                    >
                      {['Qo\'ng\'iroqlarni avtomatik yozib olish', 'Xavfsiz saqlash va shifrlash', 'Sifat nazorati va trening'].map((item, i) => (
                        <motion.li key={i} variants={fadeInUp} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                          <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Privacy Section */}
            <div id="privacy" className="w-full bg-gradient-to-br from-slate-900 to-slate-800 dark:from-surface-dark dark:to-background-dark py-20 border-y border-slate-700 dark:border-border-dark">
              <div className="max-w-[1200px] mx-auto px-4 md:px-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-12"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-bold uppercase tracking-wider mb-4">
                    <motion.span
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.6, 1, 0.6]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="material-symbols-outlined text-xl"
                    >
                      shield
                    </motion.span>
                    Mahfiylik va xavfsizlik
                  </div>
                  <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
                    BinoCRM — yopiq platforma
                  </h2>
                  <p className="text-slate-300 text-lg max-w-[700px] mx-auto">
                    Tizimga faqat tasdiqlangan kompaniyalar kira oladi. Ma'lumotlaringiz to'liq himoyalangan.
                  </p>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {[
                    { icon: 'lock', title: 'Alohida muhit', desc: 'Har bir kompaniya alohida muhitda ishlaydi. Ma\'lumotlar aralashmaydi.' },
                    { icon: 'privacy_tip', title: 'Maxfiylik kafolati', desc: 'Ma\'lumotlar uchinchi shaxslarga hech qachon berilmaydi.' },
                    { icon: 'admin_panel_settings', title: 'Rollar tizimi', desc: 'Har bir xodim faqat o\'z vakolatiga oid ma\'lumotlarni ko\'radi.' },
                    { icon: 'encrypted', title: 'Shifrlangan saqlash', desc: 'Telefon yozuvlari va moliyaviy ma\'lumotlar shifrlangan holda saqlanadi.' }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      whileHover={{ x: 4, borderLeftColor: '#f4c025' }}
                      transition={{ duration: 0.3 }}
                      className="bg-white/5 backdrop-blur-sm border-l-2 border-transparent rounded-xl p-6 hover:bg-white/10 transition-all"
                    >
                      <div className="size-12 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400 mb-4">
                        <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                      </div>
                      <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-slate-300 text-sm">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Stats Section with Count-Up */}
            <div className="w-full bg-surface-dark py-16 border-y border-border-dark">
              <div className="max-w-[1200px] mx-auto px-4 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
                <StatCounter end={35} suffix="%" label="O'rtacha xarajat qisqarishi" caption="O'rtacha natija" />
                <StatCounter end={2.5} suffix="x" label="Birinchi yilda ROI" caption="Investitsiya qaytimi" />
                <StatCounter end={500} suffix="+" label="Korporativ mijozlar" caption="Faol foydalanuvchilar" />
                <StatCounter end={99.9} suffix="%" label="Ishonchlilik kafolati" caption="Uptime ko'rsatkichi" />
              </div>
            </div>

            {/* CTA Section */}
            <motion.div
              id="contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-[960px] px-4 py-24 text-center"
            >
              <h2 className="text-slate-900 dark:text-white text-3xl md:text-5xl font-black leading-tight tracking-tighter mb-6">
                Demo ko'rishni xohlaysizmi?
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg mb-10 max-w-[700px] mx-auto">
                BinoCRM demo versiyasi faqat ruxsat asosida taqdim etiladi. Quyidagi formani to'ldiring — jamoamiz siz bilan bog'lanadi.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsModalOpen(true)}
                  className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-primary text-background-dark text-lg font-bold leading-normal tracking-[0.015em] hover:bg-primary-dark transition-all shadow-lg shadow-primary/25"
                >
                  <span className="truncate">Demo so'rash</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setInvestorMode(true)}
                  className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-transparent border border-slate-300 dark:border-border-dark text-slate-900 dark:text-white text-lg font-bold leading-normal tracking-[0.015em] hover:bg-slate-100 dark:hover:bg-surface-dark transition-all"
                >
                  <span className="truncate">Investorlar uchun</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-border-dark bg-background-light dark:bg-background-dark pt-16 pb-8">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white mb-6">
                <div className="size-6 flex items-center justify-center rounded bg-primary/20 text-primary">
                  <span className="material-symbols-outlined text-lg">apartment</span>
                </div>
                <span className="text-lg font-bold">BinoCRM</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Qurilish sohasini zamonaviy texnologiya, aniqlik va samaradorlik bilan rivojlantirish.
              </p>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-bold mb-4">Platforma</h4>
              <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => { setInvestorMode(false); setTimeout(() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>Imkoniyatlar</motion.button></li>
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => setIsModalOpen(true)}>Integratsiyalar</motion.button></li>
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => { setInvestorMode(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Korporativ</motion.button></li>
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => { setInvestorMode(false); setTimeout(() => document.getElementById('privacy')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>Xavfsizlik</motion.button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-bold mb-4">Kompaniya</h4>
              <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => { setInvestorMode(false); setTimeout(() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>Biz haqimizda</motion.button></li>
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => setIsModalOpen(true)}>Karyera</motion.button></li>
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => setInvestorMode(!investorMode)}>Yangiliklar</motion.button></li>
                <li><motion.button whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors text-left" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Aloqa</motion.button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-bold mb-4">Ijtimoiy tarmoqlar</h4>
              <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
                <li><motion.a whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors" href="#">Telegram</motion.a></li>
                <li><motion.a whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors" href="#">Instagram</motion.a></li>
                <li><motion.a whileHover={{ x: 4, color: '#f4c025' }} className="hover:text-primary transition-colors" href="#">Facebook</motion.a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-border-dark pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 dark:text-slate-400 text-xs">© 2026 BinoCRM Inc. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-6">
              <motion.a whileHover={{ y: -2 }} className="text-slate-500 dark:text-slate-400 text-xs hover:text-primary transition-colors" href="#">Maxfiylik siyosati</motion.a>
              <motion.a whileHover={{ y: -2 }} className="text-slate-500 dark:text-slate-400 text-xs hover:text-primary transition-colors" href="#">Foydalanish shartlari</motion.a>
            </div>
          </div>
        </div>
      </footer>

      {/* Styles for glow and custom fonts */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .text-glow {
          text-shadow: 0 0 20px rgba(244, 192, 37, 0.4);
        }
      ` }} />
    </div>
  );
};

export default InvestorRelations;
