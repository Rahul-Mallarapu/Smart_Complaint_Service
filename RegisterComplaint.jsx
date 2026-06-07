import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const RegisterComplaint = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    description: '',
    serviceType: 'PHYSICAL',
    location: '',
    needToActFast: false,
    specificIssue: false,
    specificIssueDescription: '',
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.description || !form.location) {
      setError('Description and location are required.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        description: form.description,
        serviceType: form.serviceType,
        location: form.location,
        needToActFast: form.needToActFast,
        specificIssue: form.specificIssue,
      };

      if (form.specificIssue && form.specificIssueDescription) {
        payload.specificIssueDescription = form.specificIssueDescription;
      }

      const res = await api.post('/user/register/complaint', payload);
      setSuccess(res.data);
      setForm({
        description: '',
        serviceType: 'PHYSICAL',
        location: '',
        needToActFast: false,
        specificIssue: false,
        specificIssueDescription: '',
      });
    } catch (err) {
      setError(err.response?.data || 'Failed to register complaint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('/user/dashboard')}>
          ← Back
        </button>
        <h2 style={styles.logo}>Smart CMS</h2>
      </div>

      <div style={styles.container}>
        <h1 style={styles.title}>Register a Complaint</h1>
        <p style={styles.sub}>Fill in the details of your issue below.</p>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <div style={styles.card}>
          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Description</label>
              <textarea
                style={styles.textarea}
                name="description"
                rows={4}
                placeholder="Describe your issue in detail..."
                value={form.description}
                onChange={handleChange}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Service type</label>
              <div style={styles.toggleRow}>
                {['PHYSICAL', 'ONLINE'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    style={{
                      ...styles.toggleBtn,
                      ...(form.serviceType === type ? styles.toggleBtnActive : {}),
                    }}
                    onClick={() => setForm({ ...form, serviceType: type })}
                  >
                    {type === 'PHYSICAL' ? '🔧 Physical' : '💻 Online'}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Location</label>
              <input
                style={styles.input}
                type="text"
                name="location"
                placeholder="e.g. Block A, Floor 2"
                value={form.location}
                onChange={handleChange}
              />
            </div>

            <div style={styles.checkRow}>
              <input
                type="checkbox"
                id="needToActFast"
                name="needToActFast"
                checked={form.needToActFast}
                onChange={handleChange}
              />
              <label htmlFor="needToActFast" style={styles.checkLabel}>
                This is a high priority issue ⚡
              </label>
            </div>

            <div style={styles.checkRow}>
              <input
                type="checkbox"
                id="specificIssue"
                name="specificIssue"
                checked={form.specificIssue}
                onChange={handleChange}
              />
              <label htmlFor="specificIssue" style={styles.checkLabel}>
                This is a specific issue (separate from existing complaint)
              </label>
            </div>

            {form.specificIssue && (
              <div style={styles.field}>
                <label style={styles.label}>Specific issue description</label>
                <textarea
                  style={styles.textarea}
                  name="specificIssueDescription"
                  rows={3}
                  placeholder="Describe what makes this a separate issue..."
                  value={form.specificIssueDescription}
                  onChange={handleChange}
                />
              </div>
            )}

            <button style={styles.btn} type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit complaint'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#f5f5f5' },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
    padding: '1rem 2rem',
  },
  backBtn: {
    fontSize: '13px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '6px 12px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    color: '#333',
  },
  logo: { fontSize: '18px', fontWeight: '500', color: '#111' },
  container: { maxWidth: '600px', margin: '0 auto', padding: '2.5rem 1rem' },
  title: { fontSize: '22px', fontWeight: '500', color: '#111', marginBottom: '6px' },
  sub: { fontSize: '14px', color: '#666', marginBottom: '1.5rem' },
  card: {
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    padding: '1.5rem',
  },
  field: { marginBottom: '1.2rem' },
  label: { display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px' },
  input: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    outline: 'none',
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  toggleRow: { display: 'flex', gap: '8px' },
  toggleBtn: {
    flex: 1,
    padding: '9px',
    fontSize: '13px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
    color: '#555',
    cursor: 'pointer',
  },
  toggleBtnActive: {
    border: '1px solid #378ADD',
    backgroundColor: '#E6F1FB',
    color: '#0C447C',
    fontWeight: '500',
  },
  checkRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '1rem',
  },
  checkLabel: { fontSize: '13px', color: '#444', cursor: 'pointer' },
  btn: {
    width: '100%',
    padding: '10px',
    marginTop: '0.5rem',
    fontSize: '14px',
    fontWeight: '500',
    backgroundColor: '#111',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  error: {
    backgroundColor: '#fff0f0',
    color: '#cc0000',
    border: '1px solid #ffcccc',
    borderRadius: '8px',
    padding: '10px 12px',
    fontSize: '13px',
    marginBottom: '1rem',
  },
  success: {
    backgroundColor: '#f0fff4',
    color: '#166534',
    border: '1px solid #bbf7d0',
    borderRadius: '8px',
    padding: '10px 12px',
    fontSize: '13px',
    marginBottom: '1rem',
  },
};

export default RegisterComplaint;