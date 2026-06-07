import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const AssignComplaint = () => {
  const navigate = useNavigate();
  const [complaintId, setComplaintId] = useState('');
  const [staffId, setStaffId] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAssign = async (e) => {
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
        `/admin/assign/complaint/staff?complaintId=${complaintId}&staffId=${staffId}`
      );
      setSuccess(res.data);
      setComplaintId('');
      setStaffId('');
    } catch (err) {
      setError(err.response?.data || 'Assignment failed.');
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
        <h1 style={styles.title}>Assign Complaint to Staff</h1>
        <p style={styles.sub}>Manually assign a complaint to a specific staff member.</p>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <div style={styles.card}>
          <form onSubmit={handleAssign}>
            <div style={styles.field}>
              <label style={styles.label}>Complaint ID</label>
              <input
                style={styles.input}
                type="number"
                placeholder="e.g. 5"
                value={complaintId}
                onChange={(e) => { setComplaintId(e.target.value); setError(''); setSuccess(''); }}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Staff ID</label>
              <input
                style={styles.input}
                type="number"
                placeholder="e.g. 3"
                value={staffId}
                onChange={(e) => { setStaffId(e.target.value); setError(''); setSuccess(''); }}
              />
            </div>
            <p style={styles.hint}>
              Tip: Go to Active Complaints → View staff to see ranked staff IDs for a complaint.
            </p>
            <button style={styles.btn} type="submit" disabled={loading}>
              {loading ? 'Assigning...' : 'Assign complaint'}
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
    display: 'flex', alignItems: 'center', gap: '1rem',
    backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0', padding: '1rem 2rem',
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
    borderRadius: '12px', padding: '1.5rem',
  },
  field: { marginBottom: '1.2rem' },
  label: { display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px' },
  input: {
    width: '100%', padding: '10px 12px', fontSize: '14px',
    border: '1px solid #ddd', borderRadius: '8px',
    outline: 'none', boxSizing: 'border-box',
  },
  hint: { fontSize: '12px', color: '#888', marginBottom: '1rem', lineHeight: '1.5' },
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
};

export default AssignComplaint;