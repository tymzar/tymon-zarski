"use client";

import { Button, Input, TextArea } from "@heroui/react";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { track } from "@/utils/analytics";

type ContactFields = {
  name: string;
  topic: string;
  message: string;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} role="alert" className="text-sm text-danger">
      {message}
    </p>
  ) : null;
}

export function Contact({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFields>();

  function field(name: keyof ContactFields, prompt: string, invalid: boolean) {
    return {
      ...register(name, {
        validate: (value) => value.trim().length > 0 || prompt,
      }),
      id: `contact-${name}`,
      required: true,
      "aria-invalid": invalid,
      "aria-describedby": invalid ? `contact-${name}-error` : undefined,
      className: "w-full min-w-0",
    };
  }

  function openDraft({ name, topic, message }: ContactFields) {
    const subject = encodeURIComponent(topic.trim());
    const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()}`);
    track("contact_form_submit");
    window.location.assign(`mailto:${email}?subject=${subject}&body=${body}`);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus(`Copy this address manually instead: ${email}`);
    }
  }

  return (
    <section className="space-y-5 border-t border-separator pt-10">
      <div className="space-y-2">
        <h2 id="tc-contact">Let’s talk</h2>
        <p className="text-pretty text-muted">
          Building something with documents, language models or messy data? I’d like to hear about it.
        </p>
      </div>
      <form noValidate className="space-y-4" onSubmit={handleSubmit(openDraft)}>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label htmlFor="contact-name" className="text-sm font-medium">
              Your name
            </label>
            <Input {...field("name", "Enter your name.", !!errors.name)} autoComplete="name" />
            <FieldError id="contact-name-error" message={errors.name?.message} />
          </div>
          <div className="grid gap-2">
            <label htmlFor="contact-topic" className="text-sm font-medium">
              Subject
            </label>
            <Input {...field("topic", "Add a subject for your email.", !!errors.topic)} />
            <FieldError id="contact-topic-error" message={errors.topic?.message} />
          </div>
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-message" className="text-sm font-medium">
            Message
          </label>
          <TextArea {...field("message", "Write a message.", !!errors.message)} rows={4} />
          <FieldError id="contact-message-error" message={errors.message?.message} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" variant="primary">
            Open email draft
          </Button>
          {/* If no mail app is set up, the draft won't open; copying the address is the fallback. */}
          <Button type="button" variant="ghost" onPress={copyEmail}>
            {status === "Copied" ? <Check /> : <Copy />}
            {status === "Copied" ? "Copied" : "Copy email"}
          </Button>
          <span className="break-words text-sm text-muted" role="status">
            {status === "Copied" ? null : status}
          </span>
        </div>
      </form>
    </section>
  );
}
