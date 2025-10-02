import React, { useState, useEffect, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [captchaToken, setCaptchaToken] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const recaptchaRef = useRef(null); 
  const [showSubmissions, setShowSubmissions] = useState(false); 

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
      recaptchaRef.current.reset(); //  Reset reCAPTCHA widget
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

        {/* Google reCAPTCHA v2 localhost test publc key */}
        <div className="recaptcha-wrapper">
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Google test key
          onChange={handleCaptchaChange}
        />
         </div>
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

      {/*  NEW Links */}
      <div style={{ marginTop: "1rem" }}>
        <a
          href="#toggle"
          onClick={(e) => {
            e.preventDefault();
            setShowSubmissions(!showSubmissions);
          }}
          style={{ color: "#007bff", marginRight: "1rem", cursor: "pointer" }}
        >
          {showSubmissions ? "Hide Submissions" : "Show Submissions"}
        </a>

        <a
          href="#clear"
          onClick={(e) => {
            e.preventDefault();
            localStorage.removeItem("contacts");
            setSubmissions([]);
            setShowSubmissions(false);
          }}
          style={{ color: "#dc3545", cursor: "pointer" }}
        >
          Clear Submissions
        </a>
      </div>

      {/*  Conditional Submissions List */}
      {showSubmissions && (
        <div style={{ marginTop: "1rem", padding: "1rem", border: "1px solid #ddd", borderRadius: "6px" }}>
          <h3>Saved Submissions</h3>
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
        </div>
      )}
    </div>
  );
}
