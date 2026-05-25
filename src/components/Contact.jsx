import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "../lib/useLang.js";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const { t } = useLang();

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1200);
  }

  return (
    <section id="contact" className="mt-8 pb-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-wide">{t("contact_h2")}</h2>
          <p className="mt-2 text-zinc-400">{t("contact_sub")}</p>
        </div>
      </div>

      <div className="glass mt-6 rounded-3xl p-6 md:p-8">
        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 text-center"
          >
            <div className="text-2xl font-semibold">{t("form_sent_h")}</div>
            <p className="mt-2 text-zinc-400">{t("form_sent_p")}</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("form_name")}</label>
              <input
                required
                type="text"
                name="name"
                placeholder={t("form_name_ph")}
                className="glass-input rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("form_email")}</label>
              <input
                required
                type="email"
                name="email"
                placeholder={t("form_email_ph")}
                className="glass-input rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("form_subject")}</label>
              <input
                required
                type="text"
                name="subject"
                placeholder={t("form_subject_ph")}
                className="glass-input rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-xs uppercase tracking-[0.1em] text-zinc-400">{t("form_message")}</label>
              <textarea
                required
                name="message"
                rows={5}
                placeholder={t("form_message_ph")}
                className="glass-input resize-none rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-shimmer rounded-xl px-6 py-3 text-sm font-semibold"
              >
                {status === "sending" ? t("form_sending") : t("form_submit")}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
