import { Link } from 'react-router-dom';
import { AlertTriangle, Map, Users, LayoutDashboard } from 'lucide-react';
import './Navbar.css'; // We'll create this or use inline styles

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <AlertTriangle className="icon" />
                <Link to="/">DisasterAlert</Link>
            </div>
            <ul className="navbar-links">
                <li>
                    <Link to="/">
                        <Map className="icon-sm" /> Public Map
                    </Link>
                </li>
                <li>
                    <Link to="/relief">
                        <Users className="icon-sm" /> Relief Org
                    </Link>
                </li>
                <li>
                    <Link to="/admin">
                        <LayoutDashboard className="icon-sm" /> Admin
                    </Link>
                </li>
                <li>
                    <Link to="/login" className="btn-login">Login</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
