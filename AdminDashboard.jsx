import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

const AdminDashboard = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const [alert, setAlert] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActiveComplaints = async () => {
      try {
        const res = await api.get('/admin/complaints/active');
        const text = res.data;
        // Backend returns "Active Complaints (N):\n─────..." — capital A
        if (text.includes('Active Complaints')) {
          setAlert('⚠ There are active complaints that require your attention.');
        }
      } catch {
        // silently ignore — dashboard still usable without the alert
      } finally {
        setLoading(false);
      }
    };
    fetchActiveComplaints();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={styles.logo}>Smart CMS</h2>
        <div style={styles.headerRight}>
          <span style={styles.emailBadge}>{auth.email}</span>
          <span style={styles.rolePill}>Admin</span>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={styles.container}>
        <h1 style={styles.greeting}>Admin Dashboard</h1>
        <p style={styles.sub}>Manage complaints, staff, and departments.</p>

        {alert && <div style={styles.alertBox}>{alert}</div>}

        <div style={styles.grid}>
          <div style={styles.card} onClick={() => navigate('/admin/complaints/active')}>
            <div style={styles.iconBox}>📋</div>
            <h3 style={styles.cardTitle}>Active Complaints</h3>
            <p style={styles.cardDesc}>View all open, assigned, and in-progress complaints.</p>
            <span style={styles.cardAction}>View complaints →</span>
          </div>

          <div style={styles.card} onClick={() => navigate('/admin/complaint/assign')}>
            <div style={styles.iconBox}>👤</div>
            <h3 style={styles.cardTitle}>Assign Complaint</h3>
            <p style={styles.cardDesc}>Assign a complaint to an available staff member.</p>
            <span style={styles.cardAction}>Assign now →</span>
          </div>

          <div style={styles.card} onClick={() => navigate('/admin/staff/assign-department')}>
            <div style={styles.iconBox}>🏢</div>
            <h3 style={styles.cardTitle}>Assign Staff to Dept</h3>
            <p style={styles.cardDesc}>Map a staff member to a department.</p>
            <span style={styles.cardAction}>Manage staff →</span>
          </div>

          <div style={styles.card} onClick={() => navigate('/admin/complaint/close')}>
            <div style={styles.iconBox}>✅</div>
            <h3 style={styles.cardTitle}>Close Complaint</h3>
            <p style={styles.cardDesc}>Verify and close resolved complaints.</p>
            <span style={styles.cardAction}>Close complaints →</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#f5f5f5' },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0', padding: '1rem 2rem',
  },
  logo: { fontSize: '18px', fontWeight: '500', color: '#111' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  emailBadge: { fontSize: '13px', color: '#555' },
  rolePill: {
    fontSize: '12px', padding: '3px 10px',
    backgroundColor: '#E6F1FB', color: '#0C447C',
    borderRadius: '20px', fontWeight: '500',
  },
  logoutBtn: {
    padding: '7px 14px', fontSize: '13px',
    border: '1px solid #ddd', borderRadius: '8px',
    backgroundColor: '#fff', cursor: 'pointer', color: '#333',
  },
  container: { maxWidth: '900px', margin: '0 auto', padding: '2.5rem 1rem' },
  greeting: { fontSize: '22px', fontWeight: '500', color: '#111', marginBottom: '6px' },
  sub: { fontSize: '14px', color: '#666', marginBottom: '1.5rem' },
  alertBox: {
    backgroundColor: '#fffbea', border: '1px solid #fde68a',
    color: '#854d0e', borderRadius: '8px',
    padding: '12px 16px', fontSize: '14px', marginBottom: '1.5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  card: {
    backgroundColor: '#fff', border: '1px solid #e0e0e0',
    borderRadius: '12px', padding: '1.5rem', cursor: 'pointer',
  },
  iconBox: { fontSize: '28px', marginBottom: '12px' },
  cardTitle: { fontSize: '15px', fontWeight: '500', color: '#111', marginBottom: '6px' },
  cardDesc: { fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '1rem' },
  cardAction: { fontSize: '13px', color: '#378ADD', fontWeight: '500' },
};

export default AdminDashboard;