import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const CloseComplaint = () => {
  const navigate = useNavigate();
  const [complaintId, setComplaintId] = useState('');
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
      const res = await api.post(`/admin/close/complaint/${complaintId}`);
      setSuccess(res.data);
      setComplaintId('');
    } catch (err) {
      setError(err.response?.data || 'Failed to close complaint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('/admin/dashboard')}>
          ← Back
        </button>
        <h2 style={styles.logo}>Smart CMS</h2>
      </div>

      <div style={styles.container}>
        <h1 style={styles.title}>Close a Complaint</h1>
        <p style={styles.sub}>
          Verify and close a complaint that is in
          PENDING_ADMIN_VERIFICATION status.
        </p>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <div style={styles.card}>
          <form onSubmit={handleSubmit}>

            <div style={styles.field}>
              <label style={styles.label}>Complaint ID</label>
              <input
                style={styles.input}
                type="number"
                placeholder="e.g. 7"
                value={complaintId}
                onChange={(e) => {
                  setComplaintId(e.target.value);
                  setError('');
                  setSuccess('');
                }}
              />
            </div>

            <div style={styles.infoBox}>
              <p style={styles.infoText}>
                ⚠ Only complaints in <strong>PENDING_ADMIN_VERIFICATION</strong> status
                can be closed. Staff ranking will be updated based on
                whether the complaint was resolved within the estimated time.
              </p>
            </div>

            <button style={styles.btn} type="submit" disabled={loading}>
              {loading ? 'Closing...' : 'Close complaint'}
            </button>
          </form>
        </div>

        <div style={styles.flowCard}>
          <p style={styles.flowTitle}>Complaint resolution flow</p>
          <div style={styles.flowSteps}>
            {[
              { label: 'OPEN', color: '#854d0e', bg: '#fefce8', border: '#fde68a' },
              { label: 'ASSIGNED', color: '#1e40af', bg: '#eff6ff', border: '#bfdbfe' },
              { label: 'IN_PROGRESS', color: '#9a3412', bg: '#fff7ed', border: '#fed7aa' },
              { label: 'PENDING_ADMIN_VERIFICATION', color: '#166534', bg: '#f0fdf4', border: '#bbf7d0' },
              { label: 'CLOSED', color: '#374151', bg: '#f9fafb', border: '#e5e7eb' },
            ].map((step, i, arr) => (
              <div key={i} style={styles.flowStep}>
                <span style={{
                  ...styles.flowBadge,
                  backgroundColor: step.bg,
                  color: step.color,
                  border: `1px solid ${step.border}`,
                }}>
                  {step.label}
                </span>
                {i < arr.length - 1 && (
                  <span style={styles.arrow}>→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#f5f5f5' },
  header: {
    display: 'flex', alignItems: 'center', gap: '1rem',
    backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0',
    padding: '1rem 2rem',
  },
  backBtn: {
    fontSize: '13px', border: '1px solid #ddd', borderRadius: '8px',
    padding: '6px 12px', backgroundColor: '#fff', cursor: 'pointer', color: '#333',
  },
  logo: { fontSize: '18px', fontWeight: '500', color: '#111' },
  container: { maxWidth: '500px', margin: '0 auto', padding: '2.5rem 1rem' },
  title: { fontSize: '22px', fontWeight: '500', color: '#111', marginBottom: '6px' },
  sub: { fontSize: '14px', color: '#666', marginBottom: '1.5rem' },
  card: {
    backgroundColor: '#fff', border: '1px solid #e0e0e0',
    borderRadius: '12px', padding: '1.5rem', marginBottom: '1rem',
  },
  field: { marginBottom: '1.2rem' },
  label: {
    display: 'block', fontSize: '13px',
    color: '#555', marginBottom: '6px',
  },
  input: {
    width: '100%', padding: '10px 12px', fontSize: '14px',
    border: '1px solid #ddd', borderRadius: '8px',
    outline: 'none', boxSizing: 'border-box',
  },
  infoBox: {
    backgroundColor: '#fffbea', border: '1px solid #fde68a',
    borderRadius: '8px', padding: '10px 14px', marginBottom: '1.2rem',
  },
  infoText: {
    fontSize: '13px', color: '#854d0e',
    lineHeight: '1.6', margin: 0,
  },
  btn: {
    width: '100%', padding: '10px', fontSize: '14px', fontWeight: '500',
    backgroundColor: '#111', color: '#fff', border: 'none',
    borderRadius: '8px', cursor: 'pointer',
  },
  error: {
    backgroundColor: '#fff0f0', color: '#cc0000', border: '1px solid #ffcccc',
    borderRadius: '8px', padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
  success: {
    backgroundColor: '#f0fff4', color: '#166534', border: '1px solid #bbf7d0',
    borderRadius: '8px', padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
  flowCard: {
    backgroundColor: '#fff', border: '1px solid #e0e0e0',
    borderRadius: '12px', padding: '1.25rem',
  },
  flowTitle: {
    fontSize: '13px', fontWeight: '500', color: '#555',
    marginBottom: '12px',
  },
  flowSteps: {
    display: 'flex', flexWrap: 'wrap',
    alignItems: 'center', gap: '6px',
  },
  flowStep: { display: 'flex', alignItems: 'center', gap: '6px' },
  flowBadge: {
    fontSize: '11px', padding: '3px 8px',
    borderRadius: '20px', fontWeight: '500',
  },
  arrow: { fontSize: '12px', color: '#aaa' },
};

export default CloseComplaint;