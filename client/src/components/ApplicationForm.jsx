import { useState } from 'react';

const empty = {
  company: '',
  position: '',
  status: 'Applied',
  location: '',
  appliedDate: '',
  notes: '',
};

export default function ApplicationForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(
    editing
      ? { ...empty, ...editing, appliedDate: editing.appliedDate?.slice(0, 10) || '' }
      : empty
  );
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const data = { ...form, appliedDate: form.appliedDate || undefined };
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
      <input type="date" name="appliedDate" value={form.appliedDate} onChange={change} />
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
