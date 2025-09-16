import { Link, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const [isAccountCreated, setIsAccountCreated] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { backendUrl, setIsLoggedIn, getUserData } = useContext(AppContext);
  const nav = useNavigate();
  const onSubmitHanler = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;
    setLoading(true);
    try {
      if (isAccountCreated) {
        const response = await axios.post(`${backendUrl}/register`, {
          name,
          email,
          password,
        });
        if (response.status === 201) {
          nav('/login');
          toast.success('Account created successfully');
          getUserData();
        } else {
          toast.error('Email already exists');
        }
      } else {
        const response = await axios.post(`${backendUrl}/login`, {
          email,
          password,
        });
        if (response.status === 200) {
          setIsLoggedIn(true);
          getUserData();
          nav('/');
        } else {
          toast.error('Email/Password is incorrect');
        }
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className="position-relative min-vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: 'linear-gradient(90deg,#6a5af9,#82b8f9)',
        border: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '30px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            gap: 5,
            alignItems: 'center',
            fontWeight: 'bold',
            fontSize: '24px',
            textDecoration: 'none',
          }}
        >
          <img src={assets.Logo} alt="logo" height={32} width={32} />
          <span className="fw-bold fs-4 text-light">Authify</span>
        </Link>
      </div>

      <div className="card p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="text-center mb-4">
          {isAccountCreated ? 'Create Account' : 'Login'}
        </h2>
        <form onSubmit={onSubmitHanler}>
          {isAccountCreated && (
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Elia Koussa"
                required
                onChange={(e) => setName(e.target.value)}
                value={name}
              />
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email Id
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              autoComplete="email"
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              placeholder="******"
              required
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>
          <div className="d-flex justify-content-between mb-3">
            <Link to="/reset-password" className="text-decoration-none">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? 'Loading...' : isAccountCreated ? 'Sign Up' : 'Login'}
          </button>
        </form>
        <div className="text-center mt-3">
          <p className="mb-0">
            {isAccountCreated ? (
              <span
                style={{ cursor: 'pointer' }}
                onClick={() => setIsAccountCreated(false)}
              >
                Login to Account
              </span>
            ) : (
              <span
                style={{ cursor: 'pointer' }}
                onClick={() => setIsAccountCreated(true)}
              >
                Create Account
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
export default Login;
