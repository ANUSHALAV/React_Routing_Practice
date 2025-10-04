import './Navbar.css';
import { Link } from 'react-router';

function Navbar() {
    return (
        <nav>
            <div className="navbarcontainer">
                <div className="companylogo">
                    <h1>MyCompany</h1>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;