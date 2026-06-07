import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const CancelComplaint = () => {
  const navigate = useNavigate();

  const [complaintId, setComplaintId] = useState('');
  const [reason, setReason] = useState('MISTAKE');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!complaintId) {
      setError('Please enter a complaint ID.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await api.post(
        `/user/cancel/complaint/${complaintId}?reason=${reason}`
      );
      setSuccess(res.data);
      setComplaintId('');
    } catch (err) {
      setError(err.response?.data || 'Failed to cancel complaint.');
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
        <h1 style={styles.title}>Cancel a Complaint</h1>
        <p style={styles.sub}>Enter the complaint ID and reason for cancellation.</p>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <div style={styles.card}>
          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Complaint ID</label>
              <input
                style={styles.input}
                type="number"
                placeholder="e.g. 12"
                value={complaintId}
                onChange={(e) => {
                  setComplaintId(e.target.value);
                  setError('');
                  setSuccess('');
                }}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Reason for cancellation</label>
              <div style={styles.toggleRow}>
                {['MISTAKE', 'BREACH'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    style={{
                      ...styles.toggleBtn,
                      ...(reason === r ? styles.toggleBtnActive : {}),
                    }}
                    onClick={() => setReason(r)}
                  >
                    {r === 'MISTAKE' ? '🙈 Mistake' : '⚠️ Breach'}
                  </button>
                ))}
              </div>
              <p style={styles.hint}>
                {reason === 'MISTAKE'
                  ? 'Use this if you raised the complaint by mistake. No penalty on staff.'
                  : 'Use this if the staff breached the estimated resolution time.'}
              </p>
            </div>

            <button style={styles.btn} type="submit" disabled={loading}>
              {loading ? 'Cancelling...' : 'Cancel complaint'}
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
  container: { maxWidth: '500px', margin: '0 auto', padding: '2.5rem 1rem' },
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
  toggleRow: { display: 'flex', gap: '8px', marginBottom: '8px' },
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
  hint: {
    fontSize: '12px',
    color: '#888',
    marginTop: '4px',
    lineHeight: '1.5',
  },
  btn: {
    width: '100%',
    padding: '10px',
    marginTop: '0.5rem',
    fontSize: '14px',
    fontWeight: '500',
    backgroundColor: '#cc0000',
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

export default CancelComplaint;