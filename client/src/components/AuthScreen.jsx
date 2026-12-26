import { useState } from 'react';
import * as api from '../api';

export default function AuthScreen({ onAuthenticated, initialError }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(initialError || '');
  const [submitting, setSubmitting] = useState(false);
  const registering = mode === 'register';

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await (registering
        ? api.register({ email, password })
        : api.login({ email, password }));
      onAuthenticated(result.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setError('');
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
        <div className="auth-tabs" aria-label="Account">
          <button
            type="button"
            className={registering ? 'secondary' : ''}
            aria-pressed={!registering}
            onClick={() => changeMode('login')}
          >
            Log in
          </button>
          <button
            type="button"
            className={registering ? '' : 'secondary'}
            aria-pressed={registering}
            onClick={() => changeMode('register')}
          >
            Register
          </button>
        </div>
        <h2>{registering ? 'Create your account' : 'Welcome back'}</h2>
        <p className="auth-description">
          {registering ? 'Start keeping your job search organized.' : 'Log in to your applications.'}
        </p>
        {(error || initialError) && <p className="error" role="alert">{error || initialError}</p>}
        <form className="auth-form" onSubmit={submit}>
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
            autoComplete={registering ? 'new-password' : 'current-password'}
            minLength={registering ? 8 : undefined}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          {registering && <small className="password-hint">Use at least 8 characters.</small>}
          <button disabled={submitting}>
            {submitting ? 'Please wait...' : registering ? 'Create account' : 'Log in'}
          </button>
        </form>
      </section>
    </main>
  );
}
