import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

const parseStaff = (text) => {
  const blocks = text.split('─────────────────────────────────────')
    .filter(b => b.trim() && b.includes('Staff ID'));

  return blocks.map(block => {
    const get = (key) => {
      const match = block.match(new RegExp(`${key}\\s*:\\s*(.+)`));
      return match ? match[1].trim() : '';
    };
    return {
      id: get('Staff ID'),
      name: get('Name'),
      email: get('Email'),
      phone: get('Phone'),
      rankingScore: get('Ranking Score'),
      totalHandled: get('Total Complaints Handled'),
      activeCount: get('Active Complaint Count'),
    };
  });
};

const AvailableStaff = () => {
  const { complaintId } = useParams();
  const navigate = useNavigate();
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [assigning, setAssigning] = useState(null);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/admin/complaint/${complaintId}/available-staff`);
        setStaffList(parseStaff(res.data));
      } catch (err) {
        setError(err.response?.data || 'Failed to load staff.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [complaintId]);

  const handleAssign = async (staffId) => {
    setAssigning(staffId);
    setError('');
    setSuccess('');
    try {
      const res = await api.post(
        `/admin/assign/complaint/staff?complaintId=${complaintId}&staffId=${staffId}`
      );
      setSuccess(res.data);
      setTimeout(() => navigate('/admin/complaints/active'), 2000);
    } catch (err) {
      setError(err.response?.data || 'Assignment failed.');
    } finally {
      setAssigning(null);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('/admin/complaints/active')}>
          ← Back
        </button>
        <h2 style={styles.logo}>Smart CMS</h2>
      </div>

      <div style={styles.container}>
        <h1 style={styles.title}>Available Staff</h1>
        <p style={styles.sub}>Complaint #{complaintId} — select a staff member to assign.</p>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success} Redirecting...</div>}
        {loading && <p style={styles.msg}>Loading staff...</p>}
        {!loading && staffList.length === 0 && (
          <p style={styles.msg}>No available staff found for this complaint's department.</p>
        )}

        <div style={styles.list}>
          {staffList.map((s, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={styles.avatar}>
                  {s.name?.charAt(0).toUpperCase()}
                </div>
                <div style={styles.info}>
                  <p style={styles.name}>
                    {s.name}
                    <span style={styles.rankPill}>Rank #{i + 1}</span>
                  </p>
                  <p style={styles.email}>{s.email}</p>
                </div>
                <button
                  style={styles.assignBtn}
                  onClick={() => handleAssign(s.id)}
                  disabled={assigning === s.id}
                >
                  {assigning === s.id ? 'Assigning...' : 'Assign'}
                </button>
              </div>

              <div style={styles.metaGrid}>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Phone</span>
                  <span style={styles.metaValue}>{s.phone || 'Not provided'}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Ranking score</span>
                  <span style={styles.metaValue}>{s.rankingScore}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Total handled</span>
                  <span style={styles.metaValue}>{s.totalHandled}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Active complaints</span>
                  <span style={styles.metaValue}>{s.activeCount}</span>
                </div>
              </div>
            </div>
          ))}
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
  container: { maxWidth: '700px', margin: '0 auto', padding: '2.5rem 1rem' },
  title: { fontSize: '22px', fontWeight: '500', color: '#111', marginBottom: '6px' },
  sub: { fontSize: '14px', color: '#666', marginBottom: '1.5rem' },
  msg: { fontSize: '14px', color: '#888', textAlign: 'center', marginTop: '2rem' },
  error: {
    backgroundColor: '#fff0f0', color: '#cc0000', border: '1px solid #ffcccc',
    borderRadius: '8px', padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
  success: {
    backgroundColor: '#f0fff4', color: '#166534', border: '1px solid #bbf7d0',
    borderRadius: '8px', padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
  list: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  card: {
    backgroundColor: '#fff', border: '1px solid #e0e0e0',
    borderRadius: '12px', padding: '1.25rem',
  },
  cardTop: {
    display: 'flex', alignItems: 'center',
    gap: '12px', marginBottom: '12px',
  },
  avatar: {
    width: '40px', height: '40px', borderRadius: '50%',
    backgroundColor: '#E6F1FB', color: '#0C447C',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: '500', fontSize: '16px', flexShrink: 0,
  },
  info: { flex: 1 },
  name: { fontSize: '14px', fontWeight: '500', color: '#111', marginBottom: '2px' },
  email: { fontSize: '13px', color: '#666' },
  rankPill: {
    fontSize: '11px', padding: '2px 8px', marginLeft: '8px',
    backgroundColor: '#f0fdf4', color: '#166534',
    border: '1px solid #bbf7d0', borderRadius: '20px',
  },
  assignBtn: {
    padding: '7px 16px', fontSize: '13px', fontWeight: '500',
    backgroundColor: '#111', color: '#fff', border: 'none',
    borderRadius: '8px', cursor: 'pointer',
  },
  metaGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '8px',
    borderTop: '1px solid #f0f0f0', paddingTop: '12px',
  },
  metaItem: { display: 'flex', flexDirection: 'column', gap: '2px' },
  metaLabel: { fontSize: '11px', color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px' },
  metaValue: { fontSize: '13px', color: '#333' },
};

export default AvailableStaff;