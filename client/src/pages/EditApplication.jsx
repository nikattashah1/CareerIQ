import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as api from '../api';
import ApplicationForm from '../components/ApplicationForm';

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return undefined;
    let active = true;
    api
      .getApplication(id)
      .then((data) => {
        if (active) setApplication(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const save = async (data) => {
    try {
      if (id) await api.updateApplication(id, data);
      else await api.createApplication(data);
      navigate('/applications');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  return (
    <main>
      <section className="page-heading">
        <div>
          <span className="eyebrow">YOUR JOB SEARCH</span>
          <h1>{id ? 'Edit application' : 'Add application'}</h1>
        </div>
      </section>
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? (
        <p>Loading application...</p>
      ) : !id || application ? (
        <ApplicationForm
          key={application?._id || 'new'}
          editing={application}
          onSave={save}
          onCancel={() => navigate('/applications')}
        />
      ) : null}
    </main>
  );
}
