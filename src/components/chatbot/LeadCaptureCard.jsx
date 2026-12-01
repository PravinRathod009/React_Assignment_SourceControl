import React, { useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,18}$/;

const LeadCaptureCard = ({ onSubmit, onSkip, isSubmitting, submittedData }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});

  if (submittedData) {
    return (
      <div className="scb-lead-card scb-lead-card--done" role="status">
        <div className="scb-lead-card__done-head">
          <span className="scb-lead-check" aria-hidden="true">✓</span>
          <strong>Details received</strong>
        </div>
        <div className="scb-lead-card__summary">
          <span>{submittedData.name}</span>
          <span>{submittedData.email}</span>
          <span>{submittedData.phone}</span>
        </div>
      </div>
    );
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (!PHONE_REGEX.test(form.phone.trim()) || digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim()
    });
  };

  return (
    <form className="scb-lead-card" onSubmit={handleSubmit} noValidate>
      <div className="scb-lead-card__header">
        <span className="scb-lead-card__pill">Quick Connect</span>
        <span className="scb-lead-card__sub">Share your details</span>
      </div>

      <div className="scb-field">
        <label htmlFor="scb-lead-name">Full Name</label>
        <input
          id="scb-lead-name"
          type="text"
          placeholder="e.g. Alex Rivera"
          value={form.name}
          onChange={handleChange("name")}
          disabled={isSubmitting}
          autoComplete="name"
        />
        {errors.name && <span className="scb-field__error">{errors.name}</span>}
      </div>

      <div className="scb-field">
        <label htmlFor="scb-lead-email">Work Email</label>
        <input
          id="scb-lead-email"
          type="email"
          placeholder="alex@company.com"
          value={form.email}
          onChange={handleChange("email")}
          disabled={isSubmitting}
          autoComplete="email"
        />
        {errors.email && (
          <span className="scb-field__error">{errors.email}</span>
        )}
      </div>

      <div className="scb-field">
        <label htmlFor="scb-lead-phone">Phone Number</label>
        <input
          id="scb-lead-phone"
          type="tel"
          placeholder="+1 (555) 234-5678"
          value={form.phone}
          onChange={handleChange("phone")}
          disabled={isSubmitting}
          autoComplete="tel"
        />
        {errors.phone && (
          <span className="scb-field__error">{errors.phone}</span>
        )}
      </div>

      <div className="scb-lead-card__actions">
        <button
          type="submit"
          className="scb-lead-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Submit Details"}
        </button>
        <button
          type="button"
          className="scb-lead-skip"
          onClick={onSkip}
          disabled={isSubmitting}
        >
          Skip for now
        </button>
      </div>
    </form>
  );
};

export default LeadCaptureCard;
