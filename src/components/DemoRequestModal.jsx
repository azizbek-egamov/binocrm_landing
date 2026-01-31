import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DemoRequestModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        company: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const validatePhone = (phone) => {
        const phoneRegex = /^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'Ism majburiy';
        } else if (formData.firstName.trim().length < 2) {
            newErrors.firstName = 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak';
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Familiya majburiy';
        } else if (formData.lastName.trim().length < 2) {
            newErrors.lastName = 'Familiya kamida 2 ta belgidan iborat bo\'lishi kerak';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Telefon raqam majburiy';
        } else if (!validatePhone(formData.phone)) {
            newErrors.phone = 'Noto\'g\'ri format. Misol: +998 90 123 45 67';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const sendToTelegram = async (data) => {
        const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
        const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

        const currentDate = new Date().toLocaleDateString('uz-UZ', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        const message = `🆕 BinoCRM DEMO so'rovi

👤 Ism: ${data.firstName}
👤 Familiya: ${data.lastName}
📞 Telefon: ${data.phone}
${data.company ? `🏢 Kompaniya: ${data.company}` : ''}

📅 Sana: ${currentDate}
🌐 Manba: binocrm.uz (Investor page)`;

        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: message,
                    parse_mode: 'HTML'
                })
            });

            if (!response.ok) {
                throw new Error('Telegram API error');
            }

            return true;
        } catch (error) {
            console.error('Telegram send error:', error);
            return false;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus(null);

        const success = await sendToTelegram(formData);

        setIsSubmitting(false);

        if (success) {
            setSubmitStatus('success');
            setTimeout(() => {
                setFormData({ firstName: '', lastName: '', phone: '', company: '' });
                setSubmitStatus(null);
                onClose();
            }, 2000);
        } else {
            setSubmitStatus('error');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handlePhoneChange = (e) => {
        let value = e.target.value;
        if (!value.startsWith('+998')) {
            value = '+998 ' + value.replace(/^\+998\s*/, '');
        }
        setFormData(prev => ({ ...prev, phone: value }));
        if (errors.phone) {
            setErrors(prev => ({ ...prev, phone: '' }));
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
                    style={{ backdropFilter: 'blur(8px)' }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-md bg-background-light dark:bg-surface-dark rounded-xl shadow-2xl border border-slate-200 dark:border-border-dark"
                    >
                        {/* Close Button */}
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={onClose}
                            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            aria-label="Yopish"
                        >
                            <span className="material-symbols-outlined text-2xl">close</span>
                        </motion.button>

                        {/* Header */}
                        <div className="p-6 border-b border-slate-200 dark:border-border-dark">
                            <div className="flex items-center gap-3 mb-2">
                                <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: "spring", delay: 0.2 }}
                                    className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary"
                                >
                                    <span className="material-symbols-outlined text-2xl">contact_mail</span>
                                </motion.div>
                                <motion.h2
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-2xl font-bold text-slate-900 dark:text-white"
                                >
                                    Demo so'rash
                                </motion.h2>
                            </div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-slate-500 dark:text-slate-400 text-sm"
                            >
                                BinoCRM demo versiyasi faqat ruxsat asosida taqdim etiladi. Ma'lumotlaringizni qoldiring — jamoamiz siz bilan bog'lanadi.
                            </motion.p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {/* First Name - Floating Label */}
                            <div className="relative">
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder=" "
                                    className={`peer w-full px-4 pt-6 pb-2 rounded-lg border ${errors.firstName
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                            : 'border-slate-300 dark:border-border-dark focus:border-primary focus:ring-primary'
                                        } bg-white dark:bg-background-dark text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all`}
                                />
                                <label
                                    htmlFor="firstName"
                                    className="absolute left-4 top-2 text-xs font-medium text-slate-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary transition-all pointer-events-none"
                                >
                                    Ism <span className="text-red-500">*</span>
                                </label>
                                {errors.firstName && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-1 text-sm text-red-500"
                                    >
                                        {errors.firstName}
                                    </motion.p>
                                )}
                            </div>

                            {/* Last Name - Floating Label */}
                            <div className="relative">
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder=" "
                                    className={`peer w-full px-4 pt-6 pb-2 rounded-lg border ${errors.lastName
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                            : 'border-slate-300 dark:border-border-dark focus:border-primary focus:ring-primary'
                                        } bg-white dark:bg-background-dark text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all`}
                                />
                                <label
                                    htmlFor="lastName"
                                    className="absolute left-4 top-2 text-xs font-medium text-slate-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary transition-all pointer-events-none"
                                >
                                    Familiya <span className="text-red-500">*</span>
                                </label>
                                {errors.lastName && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-1 text-sm text-red-500"
                                    >
                                        {errors.lastName}
                                    </motion.p>
                                )}
                            </div>

                            {/* Phone - Floating Label */}
                            <div className="relative">
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handlePhoneChange}
                                    placeholder=" "
                                    className={`peer w-full px-4 pt-6 pb-2 rounded-lg border ${errors.phone
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                            : 'border-slate-300 dark:border-border-dark focus:border-primary focus:ring-primary'
                                        } bg-white dark:bg-background-dark text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all`}
                                />
                                <label
                                    htmlFor="phone"
                                    className="absolute left-4 top-2 text-xs font-medium text-slate-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary transition-all pointer-events-none"
                                >
                                    Telefon raqam <span className="text-red-500">*</span>
                                </label>
                                {errors.phone && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-1 text-sm text-red-500"
                                    >
                                        {errors.phone}
                                    </motion.p>
                                )}
                            </div>

                            {/* Company - Floating Label */}
                            <div className="relative">
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder=" "
                                    className="peer w-full px-4 pt-6 pb-2 rounded-lg border border-slate-300 dark:border-border-dark focus:border-primary focus:ring-primary focus:ring-2 bg-white dark:bg-background-dark text-slate-900 dark:text-white focus:outline-none transition-all"
                                />
                                <label
                                    htmlFor="company"
                                    className="absolute left-4 top-2 text-xs font-medium text-slate-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary transition-all pointer-events-none"
                                >
                                    Kompaniya nomi <span className="text-slate-400 text-xs">(ixtiyoriy)</span>
                                </label>
                            </div>

                            {/* Success/Error Messages */}
                            <AnimatePresence>
                                {submitStatus === 'success' && (
                                    <motion.div
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 200 }}
                                        className="flex items-center gap-2 p-3 bg-green-100 dark:bg-green-900/20 border border-green-500 rounded-lg"
                                    >
                                        <motion.span
                                            initial={{ scale: 0, rotate: -180 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ delay: 0.2, type: "spring" }}
                                            className="material-symbols-outlined text-green-600 dark:text-green-400"
                                        >
                                            check_circle
                                        </motion.span>
                                        <p className="text-sm text-green-700 dark:text-green-300">
                                            So'rovingiz qabul qilindi. Tez orada bog'lanamiz!
                                        </p>
                                    </motion.div>
                                )}

                                {submitStatus === 'error' && (
                                    <motion.div
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        className="flex items-center gap-2 p-3 bg-red-100 dark:bg-red-900/20 border border-red-500 rounded-lg"
                                    >
                                        <span className="material-symbols-outlined text-red-600 dark:text-red-400">error</span>
                                        <p className="text-sm text-red-700 dark:text-red-300">
                                            Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                disabled={isSubmitting}
                                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark disabled:bg-slate-300 dark:disabled:bg-slate-700 text-background-dark disabled:text-slate-500 font-bold rounded-lg transition-all disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <motion.span
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="material-symbols-outlined"
                                        >
                                            progress_activity
                                        </motion.span>
                                        <span>Yuborilmoqda...</span>
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">send</span>
                                        <span>Demo so'rash</span>
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default DemoRequestModal;
