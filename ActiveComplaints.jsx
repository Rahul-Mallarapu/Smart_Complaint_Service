import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const statusColors = {
  OPEN: { bg: '#fefce8', color: '#854d0e', border: '#fde68a' },
  ASSIGNED: { bg: '#eff6ff', color: '#1e40af', border: '#bfdbfe' },
  IN_PROGRESS: { bg: '#fff7ed', color: '#9a3412', border: '#fed7aa' },
  PENDING_ADMIN_VERIFICATION: { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' },
};

const parseComplaints = (text) => {
  const blocks = text.split('─────────────────────────────────────')
    .filter(b => b.trim() && b.includes('Complaint ID'));

  return blocks.map(block => {
    const get = (key) => {
      const match = block.match(new RegExp(`${key}\\s*:\\s*(.+)`));
      return match ? match[1].trim() : '';
    };
    return {
      id: get('Complaint ID'),
      description: get('Description'),
      serviceType: get('Service Type'),
      location: get('Location'),
      status: get('Status'),
      department: get('Department'),
      userName: get('User Name'),
      userEmail: get('User Email'),
      assignedTo: get('Assigned To'),
      assignedAt: get('Assigned At'),
      deadline: get('Deadline'),
    };
  });
};

const ActiveComplaints = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [autoAssigning, setAutoAssigning] = useState(null);
  const [autoAssignResult, setAutoAssignResult] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/admin/complaints/active');
        setComplaints(parseComplaints(res.data));
      } catch (err) {
        setError(err.response?.data || 'Failed to load complaints.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleAutoAssign = async (complaintId) => {
  setAutoAssigning(complaintId);
  setError('');
  setAutoAssignResult('');
  try {
    const res = await api.post(`/admin/auto-assign/complaint/${complaintId}`);
    setAutoAssignResult(res.data);
    // Refresh list after successful auto-assign
    const refreshed = await api.get('/admin/complaints/active');
    setComplaints(parseComplaints(refreshed.data));
  } catch (err) {
    setError(err.response?.data || 'Auto-assign failed.');
  } finally {
    setAutoAssigning(null);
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
        <h1 style={styles.title}>Active Complaints</h1>
        <p style={styles.sub}>All open, assigned, and in-progress complaints.</p>

        {loading && <p style={styles.msg}>Loading...</p>}
        {error && <div style={styles.error}>{error}</div>}
{autoAssignResult && <div style={styles.success}>{autoAssignResult}</div>}
        {!loading && complaints.length === 0 && (
          <p style={styles.msg}>No active complaints.</p>
        )}

        <div style={styles.list}>
          {complaints.map((c, i) => {
            const sc = statusColors[c.status] || statusColors.OPEN;
            return (
              <div key={i} style={styles.card}>
                <div style={styles.cardTop}>
                  <div>
                    <span style={styles.idText}>#{c.id}</span>
                    <span style={{ ...styles.statusBadge, backgroundColor: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                      {c.status}
                    </span>
                  </div>
                  {c.status === 'OPEN' && (
  <div style={styles.actionRow}>
    <button
      style={styles.assignBtn}
      onClick={() => navigate(`/admin/complaint/${c.id}/available-staff`)}
    >
      View staff →
    </button>
    <button
      style={styles.autoAssignBtn}
      disabled={autoAssigning === c.id}
      onClick={() => handleAutoAssign(c.id)}
    >
      {autoAssigning === c.id ? 'Assigning...' : '⚡ Auto-assign'}
    </button>
  </div>
)}
                </div>

                <p style={styles.description}>{c.description}</p>

                <div style={styles.metaGrid}>
                  <div style={styles.metaItem}>
                    <span style={styles.metaLabel}>Service type</span>
                    <span style={styles.metaValue}>{c.serviceType}</span>
                  </div>
                  <div style={styles.metaItem}>
                    <span style={styles.metaLabel}>Location</span>
                    <span style={styles.metaValue}>{c.location}</span>
                  </div>
                  <div style={styles.metaItem}>
                    <span style={styles.metaLabel}>Department</span>
                    <span style={styles.metaValue}>{c.department}</span>
                  </div>
                  <div style={styles.metaItem}>
                    <span style={styles.metaLabel}>User</span>
                    <span style={styles.metaValue}>{c.userName}</span>
                  </div>
                  {c.assignedTo && (
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Assigned to</span>
                      <span style={styles.metaValue}>{c.assignedTo}</span>
                    </div>
                  )}
                  {c.deadline && (
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Deadline</span>
                      <span style={styles.metaValue}>{c.deadline}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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
  container: { maxWidth: '800px', margin: '0 auto', padding: '2.5rem 1rem' },
  title: { fontSize: '22px', fontWeight: '500', color: '#111', marginBottom: '6px' },
  sub: { fontSize: '14px', color: '#666', marginBottom: '1.5rem' },
  msg: { fontSize: '14px', color: '#888', textAlign: 'center', marginTop: '2rem' },
  error: {
    backgroundColor: '#fff0f0', color: '#cc0000', border: '1px solid #ffcccc',
    borderRadius: '8px', padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
  list: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  card: {
    backgroundColor: '#fff', border: '1px solid #e0e0e0',
    borderRadius: '12px', padding: '1.25rem',
  },
  cardTop: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: '10px',
  },
  idText: { fontSize: '13px', fontWeight: '500', color: '#111', marginRight: '10px' },
  statusBadge: {
    fontSize: '11px', padding: '3px 10px',
    borderRadius: '20px', fontWeight: '500',
  },
  assignBtn: {
    fontSize: '13px', color: '#378ADD', border: '1px solid #bfdbfe',
    borderRadius: '8px', padding: '5px 12px', backgroundColor: '#eff6ff', cursor: 'pointer',
  },
  description: { fontSize: '14px', color: '#333', marginBottom: '12px', lineHeight: '1.6' },
  metaGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '8px',
  },
  metaItem: { display: 'flex', flexDirection: 'column', gap: '2px' },
  metaLabel: { fontSize: '11px', color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px' },
  metaValue: { fontSize: '13px', color: '#333' },
  actionRow: {
    display: 'flex', gap: '8px', alignItems: 'center',
  },
  autoAssignBtn: {
    fontSize: '13px', color: '#166534',
    border: '1px solid #bbf7d0', borderRadius: '8px',
    padding: '5px 12px', backgroundColor: '#f0fdf4',
    cursor: 'pointer',
  },
  success: {
    backgroundColor: '#f0fff4', color: '#166534',
    border: '1px solid #bbf7d0', borderRadius: '8px',
    padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
};

export default ActiveComplaints;