import { useState } from "react";

const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/karthikgodige7@gmail.com";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");

  const copyEmail = () => {
    navigator.clipboard.writeText("karthikgodige7@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot spam trap
    if (formData.company.trim() !== "") {
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append("message", formData.message.trim());
      payload.append(
        "_subject",
        `Portfolio enquiry from ${formData.name.trim()}`
      );
      payload.append("_template", "table");
      payload.append("_captcha", "false");
      payload.append("_honey", "");

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = data.success === "true" || data.success === true;

      if (!response.ok || !isSuccess) {
        const msg = typeof data.message === "string" ? data.message : "";
        if (msg.toLowerCase().includes("activat")) {
          setStatus("error");
          setStatusMessage(
            "One-time setup needed: check karthikgodige7@gmail.com (including Spam) and click FormSubmit's 'Activate Form' link, then try again."
          );
          return;
        }
        throw new Error(msg || "Submission failed");
      }

      setStatus("success");
      setStatusMessage(
        "Thanks for reaching out! Your message has been sent directly to my inbox — I'll get back to you soon."
      );
      setFormData({ name: "", email: "", message: "", company: "" });
    } catch {
      setStatus("error");
      setStatusMessage(
        "Couldn't reach the mail relay right now (browser/network block). You can send it directly via email below."
      );
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="contact-layout">
          <div className="contact-content">
            <p className="section-label">GET IN TOUCH</p>

            <h2>
              Have an idea?
              <br />
              Let's build something.
            </h2>

            <p className="contact-description">
              I'm actively looking for Web Development and Full Stack
              internship opportunities where I can contribute clean, responsive
              code and learn from experienced engineers. Feel free to reach out.
            </p>

            <div className="contact-direct">
              <span className="contact-direct-label">DIRECT CONTACT</span>

              <div className="contact-direct-row">
                <a
                  href="mailto:karthikgodige7@gmail.com"
                  className="contact-email-link"
                >
                  ✉️ karthikgodige7@gmail.com
                </a>
                <button
                  type="button"
                  className="copy-pill-btn"
                  onClick={copyEmail}
                >
                  {copied ? "Copied! ✓" : "Copy"}
                </button>
              </div>

              <a href="tel:+916302946948" className="contact-phone-link">
                📞 +91 6302946948
              </a>

              <div className="contact-social-pills">
                <a
                  href="https://github.com/KarthikGodige"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span>↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/godige-karthik-b6353b368/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span>↗</span>
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Résumé <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-heading">
                <h3>Send me a message</h3>
                <p>Delivered straight to my inbox — no mail app required.</p>
              </div>

              {/* Hidden honeypot field for spam protection */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about the role, project, or idea..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  required
                />
              </div>

              {status === "success" && (
                <div className="contact-feedback is-success" role="status">
                  <strong>Message sent ✓</strong>
                  <p>{statusMessage}</p>
                </div>
              )}

              {status === "error" && (
                <div className="contact-feedback is-error" role="alert">
                  <strong>Delivery issue</strong>
                  <p>{statusMessage}</p>
                  <a
                    href={`mailto:karthikgodige7@gmail.com?subject=${encodeURIComponent(
                      `Portfolio enquiry from ${formData.name || "Visitor"}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
                    )}`}
                    className="contact-fallback-link"
                  >
                    Open in email app instead ↗
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="contact-submit"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  "Sending message..."
                ) : (
                  <>
                    Send message <span>↗</span>
                  </>
                )}
              </button>

              <p className="contact-form-note">
                Typically responds within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
