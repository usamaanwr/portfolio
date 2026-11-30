
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiArrowUpRight,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

// ==========================================
// CONTACT CONFIGURATION
// ==========================================

const CONTACT_EMAIL = "osamadev48@gmail.com";
const CONTACT_PHONE = "+92 307 2136203";

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

// Shared input styles
const inputClass =
  "w-full min-h-[52px] border border-[#354035] bg-[#0B0D0C] px-4 text-[14px] text-[#F2F3EE] placeholder:text-[#677367] outline-none transition-colors duration-200 focus:border-[#B8ED55]";

// Contact information
const contactDetails = [
  {
    number: "01",
    label: "EMAIL ADDRESS",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: FiMail,
  },
  {
    number: "02",
    label: "PHONE / CONTACT",
    value: CONTACT_PHONE,
    href: "tel:+923072136203",
    icon: FiPhone,
  },
  {
    number: "03",
    label: "LOCATION",
    value: "Karachi, Pakistan",
    href: null,
    icon: FiMapPin,
  },
];

// Shared scroll animation
const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" },
};

// ==========================================
// CONTACT PAGE
// ==========================================

export default function Contact() {
  const formRef = useRef(null);

  const [isSending, setIsSending] = useState(false);

  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  // ========================================
  // EMAILJS FORM SUBMISSION
  // ========================================

  const sendEmail = async (event) => {
    event.preventDefault();

    // Prevent duplicate submissions.
    if (isSending || !formRef.current) return;

    const formElement = formRef.current;
    const formData = new FormData(formElement);

    const name = String(
      formData.get("from_name") || ""
    ).trim();

    const email = String(
      formData.get("from_email") || ""
    ).trim();

    const message = String(
      formData.get("message") || ""
    ).trim();

    // Validate required fields.
    if (!name || !email || !message) {
      setFeedback({
        type: "error",
        message: "Please fill in all required fields.",
      });
      return;
    }

    const { serviceId, templateId, publicKey } =
      EMAILJS_CONFIG;

    // Verify environment configuration.
    if (!serviceId || !templateId || !publicKey) {
      console.error(
        "EmailJS configuration is missing. Check your Vite environment variables."
      );

      setFeedback({
        type: "error",
        message:
          "Contact form is temporarily unavailable. Please email me directly.",
      });

      return;
    }

    setIsSending(true);
    setFeedback({ type: "", message: "" });

    try {
      /**
       * IMPORTANT:
       *
       * This is your existing EmailJS integration.
       *
       * Form field names remain unchanged:
       * - from_name
       * - from_email
       * - message
       *
       * EmailJS uses your configured template
       * and connected email service.
       */
      await emailjs.sendForm(
        serviceId,
        templateId,
        formElement,
        publicKey
      );

      // Clear form only after successful submission.
      formElement.reset();

      setFeedback({
        type: "success",
        message:
          "Your message has been sent successfully. Thank you for reaching out!",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setFeedback({
        type: "error",
        message:
          "Unable to send your message. Please try again or email me directly.",
      });
    } finally {
      setIsSending(false);
    }
  };

  // ========================================
  // PAGE UI
  // ========================================

  return (
    <main className="min-h-screen bg-[#0B0D0C] text-[#F2F3EE]">
      <section className="pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

          {/* ====================================
              PAGE INTRODUCTION
          ==================================== */}

          <div className="mb-14">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-2 w-2 bg-[#B8ED55]" />

              <span className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#B8ED55]">
                GET IN TOUCH
              </span>

              <span className="h-px w-12 bg-[#354035]" />
            </div>

            <motion.div
              {...reveal}
              className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16"
            >
              <h1 className="font-tech text-[clamp(2.5rem,5.8vw,5.5rem)] font-medium leading-[1.1] tracking-[-0.06em]">
                Let's build
                <br />
                <span className="text-[#B8ED55]">
                  something.
                </span>
              </h1>

              <p className="max-w-xl text-[15px] leading-8 text-[#9CA59E]">
                Have a project in mind, a development
                opportunity, or a technical problem
                that needs solving? Tell me what you're
                working on and let's discuss it.
              </p>
            </motion.div>
          </div>

          {/* ====================================
              CONTACT DETAILS + FORM
          ==================================== */}

          <div className="grid items-start gap-12 border-t border-[#2D342F] pt-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

            {/* LEFT: CONTACT INFORMATION */}
            <motion.div {...reveal}>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2 w-2 bg-[#B8ED55]" />

                <h2 className="font-tech text-[11px] uppercase tracking-[0.13em] text-[#B8ED55]">
                  CONTACT INFORMATION
                </h2>
              </div>

              <div className="border-t border-[#2D342F]">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <div className="group flex items-start gap-4 border-b border-[#2D342F] py-6 transition-colors duration-300 hover:bg-[#151816]/60">
                      <span className="pt-1 font-tech text-[11px] text-[#B8ED55]">
                        / {item.number}
                      </span>

                      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-tech text-[10px] uppercase tracking-[0.13em] text-[#849184]">
                            {item.label}
                          </p>

                          <p className="mt-2 break-words text-[14px] font-medium text-[#F2F3EE] transition-colors group-hover:text-[#B8ED55] sm:text-[16px]">
                            {item.value}
                          </p>
                        </div>

                        <Icon
                          size={19}
                          aria-hidden="true"
                          className="shrink-0 text-[#B8ED55]"
                        />
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.number}
                      href={item.href}
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.number}>
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Availability message */}
              <div className="mt-10 border-l-2 border-[#B8ED55] pl-4">
                <p className="max-w-sm text-[13px] leading-7 text-[#9CA59E]">
                  Available for freelance projects,
                  collaborations, and development
                  opportunities.
                </p>
              </div>
            </motion.div>

            {/* RIGHT: CONTACT FORM */}
            <motion.div {...reveal}>
              <form
                ref={formRef}
                onSubmit={sendEmail}
                className="border border-[#354035] bg-[#151816] p-6 sm:p-9 lg:p-10"
              >
                {/* Form heading */}
                <div className="mb-9 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-tech text-[10px] uppercase tracking-[0.13em] text-[#B8ED55]">
                      DIRECT MESSAGE
                    </span>

                    <h2 className="mt-3 font-tech text-[23px] font-medium tracking-[-0.04em] sm:text-[27px]">
                      Tell me about your project.
                    </h2>
                  </div>

                  <FiSend
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-xl text-[#B8ED55]"
                  />
                </div>

                {/* NAME + EMAIL */}
                <div className="grid gap-6 sm:grid-cols-2">

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-3 block font-tech text-[10px] uppercase tracking-[0.12em] text-[#B8C2B5]"
                    >
                      YOUR NAME
                      <span className="ml-1 text-[#B8ED55]">
                        *
                      </span>
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="from_name"
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      maxLength={100}
                      className={inputClass}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-3 block font-tech text-[10px] uppercase tracking-[0.12em] text-[#B8C2B5]"
                    >
                      EMAIL ADDRESS
                      <span className="ml-1 text-[#B8ED55]">
                        *
                      </span>
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="from_email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      required
                      maxLength={254}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* MESSAGE */}
                <div className="mt-6">
                  <label
                    htmlFor="contact-message"
                    className="mb-3 block font-tech text-[10px] uppercase tracking-[0.12em] text-[#B8C2B5]"
                  >
                    YOUR MESSAGE
                    <span className="ml-1 text-[#B8ED55]">
                      *
                    </span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    maxLength={5000}
                    rows={6}
                    placeholder="Tell me about your project or requirements..."
                    className={`${inputClass} resize-y py-4 leading-7`}
                  />
                </div>

                {/* SUBMISSION FEEDBACK */}
                {feedback.message && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-5 flex items-start gap-3 border px-4 py-3 text-[12px] leading-6 ${
                      feedback.type === "success"
                        ? "border-[#688B45] bg-[#B8ED55]/10 text-[#B8ED55]"
                        : "border-[#9B5A5A] bg-[#9B5A5A]/10 text-[#E8A7A7]"
                    }`}
                  >
                    {feedback.type === "success" ? (
                      <FiCheckCircle
                        size={17}
                        className="mt-1 shrink-0"
                      />
                    ) : (
                      <FiAlertCircle
                        size={17}
                        className="mt-1 shrink-0"
                      />
                    )}

                    <span>{feedback.message}</span>
                  </div>
                )}

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="group mt-7 flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 bg-[#B8ED55] px-6 font-tech text-[12px] font-semibold tracking-[0.03em] text-[#0B0D0C] transition-colors duration-300 hover:bg-[#D4FF82] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {isSending
                      ? "SENDING MESSAGE..."
                      : "SEND MESSAGE"}
                  </span>

                  {isSending ? (
                    <span
                      aria-hidden="true"
                      className="h-5 w-5 animate-spin rounded-full border-2 border-[#0B0D0C]/25 border-t-[#0B0D0C]"
                    />
                  ) : (
                    <FiArrowUpRight
                      size={19}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </button>

                <p className="mt-5 text-center font-tech text-[10px] leading-5 text-[#849184]">
                  YOUR MESSAGE WILL BE SENT DIRECTLY VIA EMAIL.
                </p>
              </form>
            </motion.div>
          </div>

          {/* ====================================
              BOTTOM NAVIGATION
          ==================================== */}

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#2D342F] pt-6">
            <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#718075]">
              CONTACT / MUHAMMAD OSAMA
            </span>

            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="font-tech text-[11px] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
            >
              BACK TO TOP ↑
            </button>
          </div>

        </div>
      </section>
    </main>
  );
}
