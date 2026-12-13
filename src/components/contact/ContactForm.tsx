"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { SITE_INFO } from "@/config/gaming-data";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Please enter a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (values: ContactValues) => {
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      "",
      values.message,
    ].join("\n");
    const mailto = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;

    toast.info("Opening an email draft with your message.");
    window.location.assign(mailto);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-border-blue bg-deep-space/75 p-6 sm:p-8"
    >
      <h2 className="font-heading text-2xl font-bold text-white">
        Send Us a Message
      </h2>
      <p className="mt-2 text-sm text-steel-gray">
        Your email app will open with your message prepared for SSPIRE.
      </p>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
            >
              YOUR NAME
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your full name"
              {...register("name")}
              className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-alert">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
            >
              EMAIL ADDRESS
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-alert">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
          >
            SUBJECT
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder="e.g., Squad tournament booking"
            {...register("subject")}
            className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1.5 text-xs text-alert">{errors.subject.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
          >
            MESSAGE
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Write your question or inquiry here..."
            {...register("message")}
            className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-alert">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-electric-cyan px-6 py-4 text-sm font-extrabold tracking-wide text-obsidian transition-all hover:bg-white sm:w-auto"
        >
          <Mail size={16} aria-hidden="true" />
          OPEN EMAIL DRAFT
        </button>
      </div>
    </form>
  );
}
