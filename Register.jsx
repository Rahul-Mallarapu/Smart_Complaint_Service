import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userName: '',
    emailId: '',
    password: '',
    phoneNumber: '',
    role: 'USER',
    willingToTakeComplaints: false,
    location: '',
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

  const selectRole = (role) => {
    setForm({ ...form, role, willingToTakeComplaints: false });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.userName || !form.emailId || !form.password) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        userName: form.userName,
        emailId: form.emailId,
        password: form.password,
        role: form.role,
      };

      if (form.phoneNumber) payload.phoneNumber = form.phoneNumber;

      if (form.role === 'STAFF') {
        payload.willingToTakeComplaints = form.willingToTakeComplaints;
        if (form.location) payload.location = form.location;
      }

      const res = await api.post('/auth/register', payload);
      setSuccess(res.data);
      setTimeout(() => navigate('/login'), 2000);

    } catch (err) {
      setError(err.response?.data || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create an account</h2>
        <p style={styles.subtitle}>Fill in your details to get started</p>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success} Redirecting...</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input} type="text" name="userName"
              placeholder="John Doe" value={form.userName} onChange={handleChange}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email address</label>
            <input
              style={styles.input} type="email" name="emailId"
              placeholder="you@example.com" value={form.emailId} onChange={handleChange}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input} type="password" name="password"
              placeholder="••••••••" value={form.password} onChange={handleChange}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>
              Phone number <span style={{ color: '#aaa' }}>(optional)</span>
            </label>
            <input
              style={styles.input} type="tel" name="phoneNumber"
              placeholder="+91 9999999999" value={form.phoneNumber} onChange={handleChange}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>I am a</label>
            <div style={styles.roleToggle}>
              {['USER', 'ADMIN', 'STAFF'].map((r) => (
                <button
                  key={r} type="button"
                  style={{ ...styles.roleBtn, ...(form.role === r ? styles.roleBtnActive : {}) }}
                  onClick={() => selectRole(r)}
                >
                  {r === 'USER' ? '👤 User' : r === 'ADMIN' ? '🛡 Admin' : '🔧 Staff'}
                </button>
              ))}
            </div>
          </div>

          {form.role === 'STAFF' && (
            <>
              <div style={styles.field}>
                <label style={styles.label}>
                  Location <span style={{ color: '#aaa' }}>(optional)</span>
                </label>
                <input
                  style={styles.input} type="text" name="location"
                  placeholder="e.g. Block A, Floor 2"
                  value={form.location} onChange={handleChange}
                />
              </div>

              <div style={styles.checkRow}>
                <input
                  type="checkbox" id="willingToTakeComplaints"
                  name="willingToTakeComplaints"
                  checked={form.willingToTakeComplaints}
                  onChange={handleChange}
                />
                <label htmlFor="willingToTakeComplaints" style={styles.checkLabel}>
                  I am willing to take complaints immediately
                </label>
              </div>
              <p style={styles.checkHint}>
                {form.willingToTakeComplaints
                  ? '✓ Open complaints will be automatically assigned to you on registration.'
                  : 'Leave unchecked if you are not ready to accept complaints yet.'}
              </p>
            </>
          )}

          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p style={styles.switchText}>
          Already have an account?{' '}
          <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh', display: 'flex',
    alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5',
  },
  card: {
    width: '100%', maxWidth: '420px', backgroundColor: '#fff',
    borderRadius: '12px', border: '1px solid #e0e0e0', padding: '2rem',
  },
  title: { fontSize: '22px', fontWeight: '500', marginBottom: '4px', color: '#111' },
  subtitle: { fontSize: '14px', color: '#666', marginBottom: '1.5rem' },
  field: { marginBottom: '1rem' },
  label: { display: 'block', fontSize: '13px', color: '#555', marginBottom: '6px' },
  input: {
    width: '100%', padding: '10px 12px', fontSize: '14px',
    border: '1px solid #ddd', borderRadius: '8px',
    outline: 'none', boxSizing: 'border-box',
  },
  roleToggle: { display: 'flex', gap: '8px' },
  roleBtn: {
    flex: 1, padding: '9px', fontSize: '13px',
    border: '1px solid #ddd', borderRadius: '8px',
    backgroundColor: '#f9f9f9', color: '#555', cursor: 'pointer',
  },
  roleBtnActive: {
    border: '1px solid #378ADD', backgroundColor: '#E6F1FB',
    color: '#0C447C', fontWeight: '500',
  },
  checkRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' },
  checkLabel: { fontSize: '13px', color: '#444', cursor: 'pointer' },
  checkHint: { fontSize: '12px', color: '#888', marginBottom: '1rem', lineHeight: '1.5' },
  btn: {
    width: '100%', padding: '10px', marginTop: '0.5rem',
    fontSize: '14px', fontWeight: '500',
    backgroundColor: '#111', color: '#fff',
    border: 'none', borderRadius: '8px', cursor: 'pointer',
  },
  error: {
    backgroundColor: '#fff0f0', color: '#cc0000',
    border: '1px solid #ffcccc', borderRadius: '8px',
    padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
  success: {
    backgroundColor: '#f0fff4', color: '#166534',
    border: '1px solid #bbf7d0', borderRadius: '8px',
    padding: '10px 12px', fontSize: '13px', marginBottom: '1rem',
  },
  switchText: { textAlign: 'center', fontSize: '13px', color: '#666', marginTop: '1rem' },
  link: { color: '#378ADD', textDecoration: 'none' },
};

export default Register;