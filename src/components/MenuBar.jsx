import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const MenuBar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setIsLoggedIn, setUserData } =
    useContext(AppContext);
  const [dropDown, setDropDown] = useState(false);
  const dropDownRef = useRef(null);
  useEffect(() => {
    const handlelickOutside = (e) => {
      if (dropDownRef.current && !dropDownRef.current.contains(e.target)) {
        {
          /*rje3 choufa fhama*/
        }
        setDropDown(false);
      }
    };
    document.addEventListener('mousedown', handlelickOutside);
    return () => document.removeEventListener('mousedown', handlelickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const response = await axios.post(backendUrl + '/logout');
      if (response.status === 200) {
        setIsLoggedIn(false);
        setUserData(false);
        navigate('/');
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const response = await axios.post(backendUrl + '/send-otp');
      if (response.status === 200) {
        navigate('/email-verify');
        toast.success('OTP was sent successfully');
      } else {
        toast.error('Unable to send OTP');
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <nav className="navbar px-5 py-4 flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-3">
        <img src={assets.Logo} alt="logo" width={32} height={32} />
        <span className="fw-bold fs-4 text-dark">Authify</span>
      </div>

      {userData ? (
        <div className="position-relative" ref={dropDownRef}>
          <div
            className="bg-white text-white rounded-circle d-flex justify-content-center align-items-center"
            style={{
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              userSelect: 'none',
            }}
            onClick={() => setDropDown((prev) => !prev)}
          >
            {userData.name[0].toUpperCase()}
          </div>

          {dropDown && (
            <div
              className="position-absolute shadow bg-white rounded p-2"
              style={{ top: '50px', right: 0, zIndex: 100 }}
            >
              {!userData?.isAccountVerified && (
                <div
                  className="dropdown-item py-1 px-2 text-danger"
                  style={{ cursor: 'pointer' }}
                  onClick={sendVerificationOtp}
                >
                  Verify Email
                </div>
              )}
              <div
                className="dropdown-item py-1 px-2 text-danger"
                style={{ cursor: 'pointer' }}
                onClick={handleLogout}
              >
                Logout
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          className="btn btn-outline-dark rounded-pill px-3"
          onClick={() => navigate('/login')}
        >
          Login <i className="bi bi-arrow-right ms-3"></i>
        </div>
      )}
    </nav>
  );
};

export default MenuBar;
