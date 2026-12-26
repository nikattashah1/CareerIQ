import { useEffect, useState } from 'react';
import * as api from '../api';
import useAuth from '../context/useAuth';

const joinedDate = (date) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(date));

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const { updateUser } = useAuth();

  useEffect(() => {
    api
      .getProfile()
      .then((data) => {
        setProfile(data);
        setName(data.name || '');
        setEmail(data.email);
      })
      .catch((err) => setError(err.message));
  }, []);

  const startEditing = () => {
    setName(profile.name || '');
    setEmail(profile.email);
    setCurrentPassword('');
    setNewPassword('');
    setError('');
    setMessage('');
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setError('');
    setCurrentPassword('');
    setNewPassword('');
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);
    try {
      const updated = await api.updateProfile({
        name,
        email,
        currentPassword,
        newPassword,
      });
      setProfile(updated);
      updateUser(updated);
      setEditing(false);
      setCurrentPassword('');
      setNewPassword('');
      setMessage('Profile updated.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <section className="page-heading">
        <div>
          <span className="eyebrow">YOUR ACCOUNT</span>
          <h1>Profile</h1>
          <p>Your account details and job-search activity.</p>
        </div>
      </section>
      {error && <p className="error" role="alert">{error}</p>}
      {message && <p className="success-message" role="status">{message}</p>}
      {profile && (
        editing ? (
          <form className="card profile-edit-form" onSubmit={saveProfile}>
            <label htmlFor="profile-name">Name</label>
            <input
              id="profile-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              required
            />
            <label htmlFor="profile-email">Email</label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <div className="password-change-heading">
              <h2>Change password</h2>
              <p>Leave these blank to keep your current password.</p>
            </div>
            <label htmlFor="current-password">Current password</label>
            <input
              id="current-password"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
            />
            <label htmlFor="new-password">New password</label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
            <div className="profile-edit-actions">
              <button disabled={saving}>{saving ? 'Saving...' : 'Save changes'}</button>
              <button type="button" className="secondary" onClick={cancelEditing}>Cancel</button>
            </div>
          </form>
        ) : (
          <section className="card profile-card">
            <div><span>Name</span><strong>{profile.name || 'Not provided'}</strong></div>
            <div><span>Email</span><strong>{profile.email}</strong></div>
            <div><span>Joined</span><strong>{joinedDate(profile.createdAt)}</strong></div>
            <div><span>Total applications</span><strong>{profile.totalApplications}</strong></div>
            <button className="profile-edit-button" onClick={startEditing}>Edit profile</button>
          </section>
        )
      )}
    </main>
  );
}
