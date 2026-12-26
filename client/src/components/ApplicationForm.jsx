import { useState } from 'react';

const empty = {
  company: '',
  position: '',
  status: 'Applied',
  location: '',
  appliedDate: '',
  followUpDate: '',
  jobUrl: '',
  notes: '',
};

export default function ApplicationForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(
    editing
      ? {
          ...empty,
          ...editing,
          appliedDate: editing.appliedDate?.slice(0, 10) || '',
          followUpDate: editing.followUpDate?.slice(0, 10) || '',
          jobUrl: editing.jobUrl || '',
        }
      : empty
  );
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const data = {
      ...form,
      appliedDate: form.appliedDate || undefined,
      followUpDate: form.followUpDate || null,
      jobUrl: form.jobUrl.trim() || null,
    };
    const ok = await onSave(data);
    setSaving(false);
    if (ok && !editing) setForm(empty);
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{editing ? 'Edit application' : 'Add application'}</h2>
      <input name="company" placeholder="Company *" value={form.company} onChange={change} required />
      <input name="position" placeholder="Position *" value={form.position} onChange={change} required />
      <select name="status" value={form.status} onChange={change}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>
      <input name="location" placeholder="Location" value={form.location} onChange={change} />
      <div className="date-field applied-date-field">
        <label htmlFor="appliedDate">Applied date</label>
        <input
          id="appliedDate"
          type="date"
          name="appliedDate"
          value={form.appliedDate}
          onChange={change}
        />
      </div>
      <div className="date-field">
        <label htmlFor="followUpDate">Follow-up date</label>
        <input
          id="followUpDate"
          type="date"
          name="followUpDate"
          value={form.followUpDate}
          onChange={change}
        />
        <button
          type="button"
          className="secondary clear-date"
          onClick={() => setForm({ ...form, followUpDate: '' })}
          disabled={!form.followUpDate}
          aria-label="Clear follow-up date"
        >
          Clear
        </button>
      </div>
      <input
        type="url"
        name="jobUrl"
        placeholder="Job URL (https://...)"
        pattern="https?://.+"
        title="Enter a URL starting with http:// or https://"
        value={form.jobUrl}
        onChange={change}
      />
      <input name="notes" placeholder="Notes" value={form.notes} onChange={change} />
      <button disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add'}</button>
      {editing && (
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
