import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Request.css";

const emptyForm = { title: "", description: "" };

function Request() {
  const { user, login, logout } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Logged out: show the login / register options instead of the form
  if (!user) {
    return (
      <section className="container request-page">
        <h1 className="request-title">Request a Project</h1>

        <div className="request-card request-gate">
          <h2>Please log in to send a request</h2>
          <p>
            An account keeps your request tied to your contact details, so you
            can follow up on it later.
          </p>
          <div className="gate-buttons">
            <Link
              to="/login"
              state={{ from: "/request" }}
              className="btn btn-dark">
              Log in
            </Link>
            <Link to="/register" className="btn btn-outline-dark">
              Create an account
            </Link>
          </div>

          {import.meta.env.DEV && (
            <button
              type="button"
              className="dev-toggle"
              onClick={() =>
                login({ name: "Test User", email: "test@example.com" })
              }
            >
              Dev only: simulate login
            </button>
          )}
        </div>
      </section>
    );
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    if (!form.title.trim()) {
      newErrors.title = "Please tell us what you would like made.";
    }
    if (form.description.trim().length < 20) {
      newErrors.description =
        "Please add a bit more detail (at least 20 characters).";
    }
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // TEMPORARY: later this will be sent to the Express API
    console.log("Request submitted:", {
      title: form.title.trim(),
      description: form.description.trim(),
      email: user.email,
    });

    setSubmitted(true);
    setForm(emptyForm);
  }

  // Logged in, request already sent
  if (submitted) {
    return (
      <section className="container request-page">
        <h1 className="request-title">Request a Project</h1>
        <div className="request-card request-gate">
          <h2>Thank you!</h2>
          <p>Your request has been submitted.</p>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => setSubmitted(false)}
          >
            Send another request
          </button>
        </div>
      </section>
    );
  }

  // Logged in: the form
  return (
    <section className="container request-page">
      <h1 className="request-title">Request a Project</h1>
      <p className="request-intro">
        Tell us what you'd like made. Signed in as {user.email}.
      </p>

      <form className="request-card" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="title">What would you like made?</label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            maxLength={100}
            placeholder="e.g. A walnut dining table"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <p id="title-error" className="field-error">
              {errors.title}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            maxLength={2000}
            rows={7}
            placeholder="Describe what you have in mind: size, wood type, style, where it will go, any inspiration."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
          />
          {errors.description && (
            <p id="description-error" className="field-error">
              {errors.description}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn-dark">
          Submit Request
        </button>
      </form>

      {import.meta.env.DEV && (
        <button type="button" className="dev-toggle" onClick={logout}>
          Dev only: simulate logout
        </button>
      )}
    </section>
  );
}

export default Request;
