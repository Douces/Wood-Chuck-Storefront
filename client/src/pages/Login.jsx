import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../api/auth';
import './Login.css';

function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from ?? '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loginFailed, setLoginFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just logged in): send them onward
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setLoginFailed(false);
  }

  function validate() {
    const newErrors = {};
    if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.password) {
      newErrors.password = 'Please enter your password.';
    }
    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    setLoginFailed(false);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    const result = await loginUser({
      email: form.email.trim(),
      password: form.password,
    });
    setSubmitting(false);

    if (!result.ok) {
      setLoginFailed(true);
      return;
    }

    login(result.user);
  }

  return (
    <section className="container auth-page">
      <h1 className="auth-title">Log in</h1>

      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        {loginFailed && (
          <div className="auth-alert" role="alert">
            <strong>Incorrect email or password.</strong> Please try again, or{' '}
            <Link to="/register" state={location.state}>
              create an account
            </Link>
            .
          </div>
        )}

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
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && (
            <p id="password-error" className="field-error">
              {errors.password}
            </p>
          )}
        </div>

        <p className="auth-switch">
          Don't have an account?{' '}
          <Link to="/register" state={location.state}>
            Create one here.
          </Link>
        </p>

        <button type="submit" className="btn btn-dark" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </section>
  );
}

export default Login;