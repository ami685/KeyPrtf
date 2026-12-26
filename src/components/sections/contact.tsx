"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowRight, MessageSquare } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const INFOS = [
  { icon: Mail, label: "Email", value: "jabbouramine99@gmail.com", href: "mailto:jabbouramine99@gmail.com" },
  { icon: Phone, label: "Téléphone", value: "+212 633-321260", href: "tel:+212633321260" },
  { icon: MapPin, label: "Localisation", value: "Maroc 🇲🇦", href: null },
];

const EMPTY = { name: "", email: "", subject: "", message: "" };

const card = "border border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/60 backdrop-blur-sm";
const labelClass = "block text-xs font-semibold mb-1.5 uppercase tracking-widest text-muted-foreground";
const inputClass =
  "w-full px-4 py-3 rounded-xl text-base outline-none border border-black/10 dark:border-white/10 bg-gray-50 dark:bg-white/5 focus:border-blue-600 transition-colors";

const ContactSection = () => {
  const [formData, setFormData] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "e100cb72-09d0-4fb8-bfb5-662cae69e9a1",
          ...formData,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setSent(true);
        setFormData(EMPTY);
        setTimeout(() => setSent(false), 5000);
      } else {
        alert("Une erreur est survenue. Veuillez réessayer.");
      }
    } catch {
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-6xl mx-auto px-6 py-28">
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={
          <>
            Un projet en tête ? <br />
            Parlons-en.
          </>
        }
      />

      <p className="relative z-[9999] max-w-lg mx-auto mb-12 text-center text-muted-foreground">
        Disponible pour des missions de <strong>conception pédagogique</strong>,{" "}
        <strong>digital learning</strong> et{" "}
        <strong>accompagnement de dispositifs de formation</strong>. Je réponds sous 24 h.
      </p>

      <div className="relative z-[9999] grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className={labelClass}>Coordonnées</h3>
          <div className="space-y-3 mb-10">
            {INFOS.map((item) => (
              <motion.div key={item.label} whileHover={{ x: 4 }} className={`flex items-center gap-4 p-4 rounded-2xl ${card}`}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-blue-600/10 text-blue-600 dark:text-blue-400">
                  <item.icon size={17} />
                </div>
                <div>
                  <div className={labelClass}>{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="text-base font-normal hover:text-blue-500 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-base font-normal">{item.value}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <h3 className={labelClass}>Réseaux & profils</h3>
          <div className="flex gap-3 mb-10">
            <a
              href="https://linkedin.com/in/amine-jabbour"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-medium text-white bg-[#0a66c2] hover:-translate-y-0.5 transition-transform"
            >
              <SiLinkedin size={16} />
              LinkedIn
            </a>
            <a
              href="https://github.com/ami685"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-medium text-white bg-[#24292f] dark:bg-white/10 hover:-translate-y-0.5 transition-transform"
            >
              <SiGithub size={16} />
              GitHub
            </a>
          </div>

          <div className="p-5 rounded-2xl border border-dashed border-blue-600/20 bg-blue-600/5">
            <p className="text-base leading-relaxed italic text-muted-foreground">
              « Non point enseigner la vertu ni la vérité, mais garantir le cœur du vice et l&apos;esprit de l&apos;erreur. »
            </p>
            <p className="text-xs mt-2 font-medium text-muted-foreground">— Jean-Jacques Rousseau</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`rounded-3xl p-8 ${card}`}
        >
          <div className="flex items-center gap-3 mb-7">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-blue-400">
              <MessageSquare size={17} />
            </div>
            <div>
              <p className="font-semibold text-base">Envoyer un message</p>
              <p className="text-sm font-semibold text-muted-foreground">Réponse garantie sous 24 h</p>
            </div>
          </div>

          {sent ? (
            <div className="flex flex-col items-center justify-center py-14 gap-4 text-center">
              <CheckCircle size={40} className="text-green-500" />
              <p className="font-semibold text-lg">Message envoyé !</p>
              <p className="text-base text-muted-foreground">Je vous réponds dans les meilleurs délais.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label>
                  <span className={labelClass}>Nom</span>
                  <input name="name" type="text" required placeholder="Votre nom" value={formData.name} onChange={update} className={inputClass} />
                </label>
                <label>
                  <span className={labelClass}>Email</span>
                  <input name="email" type="email" required placeholder="votre@email.com" value={formData.email} onChange={update} className={inputClass} />
                </label>
              </div>
              <label className="block">
                <span className={labelClass}>Sujet</span>
                <input name="subject" type="text" required placeholder="Objet de votre message" value={formData.subject} onChange={update} className={inputClass} />
              </label>
              <label className="block">
                <span className={labelClass}>Message</span>
                <textarea name="message" required rows={5} placeholder="Décrivez votre projet ou votre besoin…" value={formData.message} onChange={update} className={`${inputClass} resize-none`} />
              </label>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  "Envoi en cours…"
                ) : (
                  <>
                    <Send size={15} />
                    Envoyer le message
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
              <p className="text-center text-xs text-muted-foreground">Vos données ne sont jamais partagées.</p>
            </form>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;