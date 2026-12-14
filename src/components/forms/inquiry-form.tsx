"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { useSubmitInquiryMutation } from "@/lib/api";

type InquiryValues = { name: string; email: string; phone: string; message: string };
const inquirySchema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(10, "Enter a valid phone number."),
  message: z.string().min(10, "Add a little more detail to your message."),
});

export function InquiryForm({ propertyId, propertyTitle }: { propertyId: string; propertyTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitInquiry] = useSubmitInquiryMutation();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<InquiryValues>({
    defaultValues: { name: "", email: "", phone: "", message: `Hi, I'm interested in ${propertyTitle}. Please share more details.` },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError("");
    const result = inquirySchema.safeParse(values);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in values) setError(field as keyof InquiryValues, { message: issue.message });
      }
      return;
    }
    try {
      await submitInquiry({ id: propertyId, body: values }).unwrap();
      setSubmitted(true);
    } catch (error) {
      const message = error && typeof error === "object" && "data" in error ? (error as { data?: { message?: unknown } }).data?.message : undefined;
      setSubmitError(typeof message === "string" ? message : "The inquiry could not be sent. Please try again.");
    }
  });

  if (submitted) {
    return <div className="inquiry-success" role="status"><CheckCircle2 size={25} /><strong>Your inquiry was sent.</strong><span>The property owner will be in touch.</span></div>;
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <label>Your name<input autoComplete="name" {...register("name")} placeholder="Full name" />{errors.name && <small className="field-error">{errors.name.message}</small>}</label>
      <div className="form-two-col"><label>Email address<input autoComplete="email" {...register("email")} placeholder="you@example.com" type="email" />{errors.email && <small className="field-error">{errors.email.message}</small>}</label><label>Phone number<input autoComplete="tel" {...register("phone")} placeholder="+91" type="tel" />{errors.phone && <small className="field-error">{errors.phone.message}</small>}</label></div>
      <label>Message<textarea {...register("message")} rows={4} />{errors.message && <small className="field-error">{errors.message.message}</small>}</label>
      {submitError && <p className="form-error" role="alert">{submitError}</p>}
      <button className="button button-dark form-submit" disabled={isSubmitting} type="submit">{isSubmitting ? "Saving…" : "Send inquiry"} <Send size={15} /></button>
    </form>
  );
}
