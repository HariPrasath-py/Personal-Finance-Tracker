import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { LogOut, PieChart } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <nav>
            <div className="container flex justify-between items-center">
                <Link to="/" className="nav-link flex items-center space-x-2">
                    <PieChart size={24} />
                    <span>FinanceTracker</span>
                </Link>
                <div className="flex items-center space-x-4">
                    <span style={{ color: '#4b5563' }}>Welcome, {user.username}</span>
                    <button onClick={logout} className="logout-btn">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
