import { Link, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const EmailVerify = () => {
  const inputRef = useRef([]);
  const [loading, setLaoding] = useState(false);
  const { getUserData, isLoggedIn, userData, backendUrl } =
    useContext(AppContext);
  const nav = useNavigate();

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, '');
    e.target.value = value;
    if (value && index < 5) {
      inputRef.current[index + 1].focus();
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !e.target.value && index > 0) {
      inputRef.current[index - 1].focus();
    }
  };
  const handlePaste = (e) => {
    e.preventDefault();

    const paste = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6)
      .split('');

    paste.forEach((digit, i) => {
      if (inputRef.current[i]) {
        inputRef.current[i].value = digit;
      }
    });

    const next = paste.length < 6 ? paste.length : 5;
    inputRef.current[next]?.focus();
  };
  const handleVerify = async () => {
    const otp = inputRef.current.map((input) => input.value).join('');

    if (otp.length !== 6) {
      toast.error('Please enter all 6 digits of the OTP.');
      return;
    }
    setLaoding(true);
    try {
      const response = await axios.post(backendUrl + '/verify-otp', { otp });
      if (response.status === 200) {
        toast.success('OTP verified successfully');
        getUserData();
        nav('/');
      } else {
        toast.error('Invalid Otp');
      }
    } catch {
      toast.error('Failed to verify otp.Please try again');
    } finally {
      setLaoding(false);
    }
  };

  useEffect(() => {
    isLoggedIn && userData && userData.isAccountVerified && nav('/');
  }, [isLoggedIn, userData]);
  return (
    <div
      className="email-verify-container d-flex align-items-center justify-content-center vh-100"
      style={{
        background: 'linear-gradient(90deg, #6a5af9, #8268f9)',
        borderRadius: 'none',
      }}
    >
      <Link
        to="/"
        className="position-absolute top-0 start-0 p-4 d-flex gap-2 text-decoration-none"
      >
        <img src={assets.Logo} alt="logo" height={32} width={32} />
        <span className="fs-4 fw-semibold text-light">Authify</span>
      </Link>
      <div className="p-5 rounded-4 shadow bg-white" style={{ width: '400px' }}>
        <h4 className="text-center fw-bold mb-2">Email Verify OTP</h4>
        <p className="text-center  mb-4">
          Enter the 6-digit code sent to your email.
        </p>

        <div className="d-flex justify-content-between gap-2 mb-4 text-center text-white-50 mb-2">
          {[...Array(6)].map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              ref={(el) => (inputRef.current[i] = el)}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              onPaste={handlePaste}
              className="form-control text-center fs-4 otp-input"
            />
          ))}
        </div>
        <button
          className="btn btn-primary w-100 fw-semibold"
          disabled={false}
          onClick={handleVerify}
        >
          {loading ? 'Veifying...' : 'Verify email'}
        </button>
      </div>
    </div>
  );
};
export default EmailVerify;
