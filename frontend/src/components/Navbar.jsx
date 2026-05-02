import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, LayoutDashboard, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setMenuOpen(false);
        navigate('/');
    };

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 bg-ngo-green rounded-full flex items-center justify-center text-white font-bold">
                        V
                    </div>
                    <span className="font-bold text-gray-800 text-lg">VillageData</span>
                </Link>
                
                {/* Desktop Menu */}
                <div className="hidden sm:flex items-center space-x-6">
                    {location.pathname !== '/' && (
                        <Link to="/" className="text-gray-600 hover:text-ngo-green transition-colors flex items-center text-sm font-medium">
                            <Home className="w-4 h-4 mr-1" /> Directory
                        </Link>
                    )}
                    
                    {token ? (
                        <>
                            <Link to="/admin" className="text-gray-600 hover:text-ngo-green transition-colors flex items-center text-sm font-medium">
                                <LayoutDashboard className="w-4 h-4 mr-1" /> Dashboard
                            </Link>
                            <button onClick={handleLogout} className="text-gray-600 hover:text-red-500 transition-colors flex items-center text-sm font-medium">
                                <LogOut className="w-4 h-4 mr-1" /> Logout
                            </button>
                        </>
                    ) : (
                        location.pathname !== '/login' && (
                            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-ngo-green flex items-center">
                                <ShieldAlert className="w-4 h-4 mr-1" /> Admin
                            </Link>
                        )
                    )}
                </div>

                {/* Mobile Hamburger Button */}
                <button 
                    onClick={toggleMenu}
                    className="sm:hidden p-2 text-gray-600 hover:text-ngo-green transition-colors focus:outline-none"
                >
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div className="sm:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="flex flex-col px-4 py-3 space-y-4">
                        {location.pathname !== '/' && (
                            <Link to="/" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-ngo-green transition-colors flex items-center text-base font-medium">
                                <Home className="w-5 h-5 mr-3" /> Village Directory
                            </Link>
                        )}
                        
                        {token ? (
                            <>
                                <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-ngo-green transition-colors flex items-center text-base font-medium">
                                    <LayoutDashboard className="w-5 h-5 mr-3" /> Admin Dashboard
                                </Link>
                                <button onClick={handleLogout} className="text-red-500 hover:text-red-600 transition-colors flex items-center text-base font-medium text-left">
                                    <LogOut className="w-5 h-5 mr-3" /> Logout
                                </button>
                            </>
                        ) : (
                            location.pathname !== '/login' && (
                                <Link to="/login" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-ngo-green flex items-center text-base font-medium">
                                    <ShieldAlert className="w-5 h-5 mr-3" /> Admin Login
                                </Link>
                            )
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
