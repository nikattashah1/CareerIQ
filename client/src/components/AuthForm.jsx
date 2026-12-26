import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import * as api from '../api';
import useAuth from '../context/useAuth';

export default function AuthForm({ register = false }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn, authMessage } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const message = location.state?.message || (!register ? authMessage : '');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (register) {
        const result = await api.register({ name, email, password });
        navigate('/login', { replace: true, state: { message: result.message } });
      } else {
        const result = await api.login({ email, password });
        signIn(result.token);
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <header className="app-header auth-header">
        <div>
          <span className="eyebrow">JOB SEARCH, ORGANIZED</span>
          <h1>CareerIQ</h1>
          <p>Keep every application, interview, and follow-up moving forward.</p>
        </div>
      </header>
      <section className="card auth-card">
        <h2>{register ? 'Create your account' : 'Welcome back'}</h2>
        <p className="auth-description">
          {register ? 'Start keeping your job search organized.' : 'Log in to your applications.'}
        </p>
        {message && <p className="success-message" role="status">{message}</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <form className="auth-form" onSubmit={submit}>
          {register && (
            <>
              <label htmlFor="auth-name">Name</label>
              <input
                id="auth-name"
                autoComplete="name"
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </>
          )}
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            autoComplete={register ? 'new-password' : 'current-password'}
            minLength={register ? 8 : undefined}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          {register && <small className="password-hint">Use at least 8 characters.</small>}
          <button disabled={submitting}>
            {submitting ? 'Please wait...' : register ? 'Create account' : 'Log in'}
          </button>
        </form>
        <p className="auth-switch">
          {register ? 'Already registered?' : 'New to CareerIQ?'}{' '}
          <Link to={register ? '/login' : '/register'}>{register ? 'Log in' : 'Create an account'}</Link>
        </p>
      </section>
    </main>
  );
}
