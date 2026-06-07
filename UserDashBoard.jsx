import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const UserDashboard = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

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
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={styles.container}>
        <h1 style={styles.greeting}>Hello, {auth.email} 👋</h1>
        <p style={styles.sub}>What would you like to do today?</p>

        <div style={styles.grid}>
          <div
            style={styles.card}
            onClick={() => navigate('/user/complaint/register')}
          >
            <div style={styles.iconBox}>📝</div>
            <h3 style={styles.cardTitle}>Register Complaint</h3>
            <p style={styles.cardDesc}>
              Raise a new complaint for an issue you are facing.
            </p>
            <span style={styles.cardAction}>Get started →</span>
          </div>

          <div
            style={styles.card}
            onClick={() => navigate('/user/complaint/cancel')}
          >
            <div style={styles.iconBox}>❌</div>
            <h3 style={styles.cardTitle}>Cancel Complaint</h3>
            <p style={styles.cardDesc}>
              Cancel an existing complaint by providing a reason.
            </p>
            <span style={styles.cardAction}>Go to cancel →</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
    padding: '1rem 2rem',
  },
  logo: {
    fontSize: '18px',
    fontWeight: '500',
    color: '#111',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  emailBadge: {
    fontSize: '13px',
    color: '#555',
  },
  logoutBtn: {
    padding: '7px 14px',
    fontSize: '13px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    color: '#333',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2.5rem 1rem',
  },
  greeting: {
    fontSize: '22px',
    fontWeight: '500',
    color: '#111',
    marginBottom: '6px',
  },
  sub: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1rem',
  },
  card: {
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    padding: '1.5rem',
    cursor: 'pointer',
    transition: 'box-shadow 0.15s',
  },
  iconBox: {
    fontSize: '28px',
    marginBottom: '12px',
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '500',
    color: '#111',
    marginBottom: '6px',
  },
  cardDesc: {
    fontSize: '13px',
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '1rem',
  },
  cardAction: {
    fontSize: '13px',
    color: '#378ADD',
    fontWeight: '500',
  },
};

export default UserDashboard;