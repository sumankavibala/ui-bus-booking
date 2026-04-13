import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    navigate(e.target.value);
  };

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => navigate('/')}>
        <div className="brand-icon">
          BMS
        </div>
        <h1>Book My Bus - Frontend</h1>
      </div>

      <div>
        <select 
          className="nav-select" 
          value={location.pathname} 
          onChange={handleChange}
        >
          <option value="/reservation">Reservation</option>
          <option value="/dashboard">Dashboard</option>
        </select>
      </div>
    </nav>
  );
};

export default Navbar;
