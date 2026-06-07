import { useState } from 'react';
import api from '../../api/axios';

const ResolveComplaint = () => {
  const [complaintId, setComplaintId] = useState('');
  const [staffId, setStaffId] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!complaintId || !staffId) {
      setError('Both complaint ID and staff ID are required.');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await api.post(
        `/staff/complaint/resolve/${complaintId}?staffId=${staffId}`
      );
      setSuccess(res.data);
      setComplaintId('');
      setStaffId('');
    } catch (err) {
      setError(err.response?.data || 'Failed to resolve complaint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={styles.logo}>Smart CMS</h2>
        <span style={styles.staffPill}>Staff Portal</span>
      </div>

      <div style={styles.container}>
        <div style={styles.topSection}>
          <div style={styles.iconCircle}>🛠</div>
          <h1 style={styles.title}>Resolve a Complaint</h1>
          <p style={styles.sub}>
            Enter your staff ID and the complaint ID from the
            assignment email you received.
          </p>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {success ? (
          <div style={styles.successCard}>
            <div style={styles.successIcon}>✅</div>
            <p style={styles.successTitle}>Complaint marked as resolved</p>
            <p style={styles.successDesc}>{success}</p>
            <p style={styles.successHint}>
              The admin has been notified and will verify and close
              the complaint shortly.
            </p>
            <button
              style={styles.resolveAnotherBtn}
              onClick={() => {
                setSuccess('');
                setError('');
              }}
            >
              Resolve another complaint
            </button>
          </div>
        ) : (
          <div style={styles.card}>
            <form onSubmit={handleSubmit}>

              <div style={styles.field}>
                <label style={styles.label}>Staff ID</label>
                <input
                  style={styles.input}
                  type="number"
                  placeholder="e.g. 3"
                  value={staffId}
                  onChange={(e) => {
                    setStaffId(e.target.value);
                    setError('');
                  }}
                />
                <p style={styles.hint}>
                  Find this in the assignment email sent to you.
                </p>
              </div>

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
                  }}
                />
                <p style={styles.hint}>
                  Find this in the assignment email sent to you.
                </p>
              </div>

              <div style={styles.infoBox}>
                <p style={styles.infoText}>
                  ⚠ Only mark as resolved once you have fully addressed
                  the complaint. The admin will verify before closing.
                </p>
              </div>

              <button style={styles.btn} type="submit" disabled={loading}>
                {loading ? 'Submitting...' : 'Mark as resolved'}
              </button>
            </form>
          </div>
        )}

        <div style={styles.flowCard}>
          <p style={styles.flowTitle}>What happens after you submit</p>
          <div style={styles.steps}>
            {[
              {
                icon: '🛠',
                label: 'You mark complaint as resolved',
              },
              {
                icon: '📧',
                label: 'Admin receives verification email',
              },
              {
                icon: '✅',
                label: 'Admin verifies and closes complaint',
              },
              {
                icon: '📬',
                label: 'User is notified of resolution',
              },
            ].map((step, i) => (
              <div key={i} style={styles.step}>
                <div style={styles.stepIcon}>{step.icon}</div>
                <div style={styles.stepConnector}>
                  <div style={styles.stepDot} />
                  {i < 3 && <div style={styles.stepLine} />}
                </div>
                <p style={styles.stepLabel}>{step.label}</p>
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
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0',
    padding: '1rem 2rem',
  },
  logo: { fontSize: '18px', fontWeight: '500', color: '#111' },
  staffPill: {
    fontSize: '12px', padding: '4px 12px',
    backgroundColor: '#f0fdf4', color: '#166534',
    border: '1px solid #bbf7d0', borderRadius: '20px',
    fontWeight: '500',
  },
  container: { maxWidth: '500px', margin: '0 auto', padding: '2.5rem 1rem' },
  topSection: { textAlign: 'center', marginBottom: '1.5rem' },
  iconCircle: {
    fontSize: '32px', marginBottom: '12px',
  },
  title: {
    fontSize: '22px', fontWeight: '500',
    color: '#111', marginBottom: '8px',
  },
  sub: {
    fontSize: '14px', color: '#666',
    lineHeight: '1.6', maxWidth: '380px',
    margin: '0 auto',
  },
  card: {
    backgroundColor: '#fff', border: '1px solid #e0e0e0',
    borderRadius: '12px', padding: '1.5rem',
    marginBottom: '1rem',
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
  hint: {
    fontSize: '12px', color: '#aaa',
    marginTop: '5px', lineHeight: '1.5',
  },
  infoBox: {
    backgroundColor: '#fffbea', border: '1px solid #fde68a',
    borderRadius: '8px', padding: '10px 14px',
    marginBottom: '1.2rem',
  },
  infoText: {
    fontSize: '13px', color: '#854d0e',
    lineHeight: '1.6', margin: 0,
  },
  btn: {
    width: '100%', padding: '10px', fontSize: '14px',
    fontWeight: '500', backgroundColor: '#111',
    color: '#fff', border: 'none',
    borderRadius: '8px', cursor: 'pointer',
  },
  error: {
    backgroundColor: '#fff0f0', color: '#cc0000',
    border: '1px solid #ffcccc', borderRadius: '8px',
    padding: '10px 12px', fontSize: '13px',
    marginBottom: '1rem',
  },
  successCard: {
    backgroundColor: '#fff', border: '1px solid #bbf7d0',
    borderRadius: '12px', padding: '2rem',
    textAlign: 'center', marginBottom: '1rem',
  },
  successIcon: { fontSize: '36px', marginBottom: '12px' },
  successTitle: {
    fontSize: '16px', fontWeight: '500',
    color: '#166534', marginBottom: '8px',
  },
  successDesc: {
    fontSize: '14px', color: '#333',
    marginBottom: '8px', lineHeight: '1.6',
  },
  successHint: {
    fontSize: '13px', color: '#888',
    lineHeight: '1.6', marginBottom: '1.5rem',
  },
  resolveAnotherBtn: {
    padding: '8px 20px', fontSize: '13px',
    border: '1px solid #ddd', borderRadius: '8px',
    backgroundColor: '#fff', cursor: 'pointer', color: '#333',
  },
  flowCard: {
    backgroundColor: '#fff', border: '1px solid #e0e0e0',
    borderRadius: '12px', padding: '1.25rem',
  },
  flowTitle: {
    fontSize: '13px', fontWeight: '500',
    color: '#555', marginBottom: '1rem',
  },
  steps: { display: 'flex', flexDirection: 'column', gap: '0' },
  step: {
    display: 'flex', alignItems: 'flex-start',
    gap: '12px', paddingBottom: '4px',
  },
  stepIcon: { fontSize: '18px', width: '24px', textAlign: 'center', flexShrink: 0 },
  stepConnector: {
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', flexShrink: 0,
  },
  stepDot: {
    width: '8px', height: '8px', borderRadius: '50%',
    backgroundColor: '#166534', marginTop: '6px',
  },
  stepLine: {
    width: '1px', height: '24px',
    backgroundColor: '#bbf7d0', margin: '2px 0',
  },
  stepLabel: {
    fontSize: '13px', color: '#444',
    lineHeight: '1.6', paddingTop: '4px',
  },
};

export default ResolveComplaint;