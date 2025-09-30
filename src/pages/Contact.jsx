import React, { useState, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha"; //  Import reCAPTCHA

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [captchaToken, setCaptchaToken] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  // Load saved submissions from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("contacts") || "[]");
    setSubmissions(saved);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.name && form.email && form.message && captchaToken) {
      const newEntry = {
        name: form.name,
        email: form.email,
        message: form.message,
        date: new Date().toLocaleString(),
      };

      const updated = [newEntry, ...submissions];
      setSubmissions(updated);
      localStorage.setItem("contacts", JSON.stringify(updated));
      setForm({ name: "", email: "", message: "" });
      setCaptchaToken(null);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } else {
      alert("Please complete all fields and verify the CAPTCHA.");
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Contact Us</h2>

      {submitted && (
        <div style={{ background: "#e0ffe0", padding: "1rem", borderRadius: "6px", marginBottom: "1rem" }}>
          Thank you! Your message has been received.
        </div>
      )}

      {/* Contact Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
        />

        {/*  Google reCAPTCHA v2 */}
        <ReCAPTCHA
          sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Test key from Google
          onChange={handleCaptchaChange}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Submit
        </button>
      </form>

      {/* Submissions List */}
      <h3 style={{ marginTop: "2rem" }}>Saved Submissions</h3>
      {submissions.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        <ul>
          {submissions.map((s, i) => (
            <li key={i}>
              <strong>{s.name}</strong> ({s.email}) — {s.message} <em>[{s.date}]</em>
            </li>
          ))}
        </ul>
      )}

      {/* Clear button for testing/demo */}
      <button
        onClick={() => {
          localStorage.removeItem("contacts");
          setSubmissions([]);
        }}
        style={{
          marginTop: "1rem",
          padding: "8px",
          background: "#dc3545",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Clear All Submissions
      </button>

      {/*  Client Note (as comment): 
          For production use, generate your own reCAPTCHA site + secret keys 
          at https://www.google.com/recaptcha/admin/create
          Never expose the secret key in frontend code!
      */}
    </div>
  );
}
