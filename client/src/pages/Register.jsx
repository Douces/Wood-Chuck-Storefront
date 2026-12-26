import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../api/auth';
import './Login.css';

const emptyForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function Register() {
  const { user, login } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from ?? '/';

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just registered): send them onward
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setSubmitError('');
  }

  function validate() {
    const newErrors = {};
    if (form.name.trim().length < 2) {
      newErrors.name = 'Please enter your name.';
    }
    if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (form.password.length < 8) {
      newErrors.password = 'Your password must be at least 8 characters.';
    }
    if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = 'The passwords do not match.';
    }
    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    setSubmitError('');
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    const result = await registerUser({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.reason === 'email_taken' ? 'email_taken' : 'unknown');
      return;
    }

    login(result.user);
  }

  return (
    <section className="container auth-page">
      <h1 className="auth-title">Create an account</h1>

      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        {submitError === 'email_taken' && (
          <div className="auth-alert" role="alert">
            <strong>An account with that email already exists.</strong>{' '}
            <Link to="/login" state={location.state}>
              Log in instead
            </Link>
            .
          </div>
        )}
        {submitError === 'unknown' && (
          <div className="auth-alert" role="alert">
            <strong>Something went wrong.</strong> Please try again.
          </div>
        )}

        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? 'password-error' : 'password-hint'
            }
          />
          <p id="password-hint" className="field-hint">
            At least 8 characters.
          </p>
          {errors.password && (
            <p id="password-error" className="field-error">
              {errors.password}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword ? 'confirm-error' : undefined
            }
          />
          {errors.confirmPassword && (
            <p id="confirm-error" className="field-error">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login" state={location.state}>
            Log in here.
          </Link>
        </p>

        <button type="submit" className="btn btn-dark" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </section>
  );
}

export default Register;