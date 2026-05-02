import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Lock, User } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            navigate('/admin');
        } catch (err) {
            setError(err.response?.data?.msg || 'Login failed');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-4">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-8">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-blue-50 text-ngo-blue rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Admin Login</h2>
                    <p className="text-gray-500 mt-2">Secure access for NGO managers</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="flex items-center text-gray-700 font-semibold mb-2">
                            <User className="w-4 h-4 mr-2" /> Username
                        </label>
                        <input 
                            type="text" 
                            name="username" 
                            value={formData.username} 
                            onChange={handleChange} 
                            placeholder="admin"
                            required 
                        />
                    </div>
                    
                    <div>
                        <label className="flex items-center text-gray-700 font-semibold mb-2">
                            <Lock className="w-4 h-4 mr-2" /> Password
                        </label>
                        <input 
                            type="password" 
                            name="password" 
                            value={formData.password} 
                            onChange={handleChange} 
                            placeholder="••••••••"
                            required 
                        />
                    </div>

                    <button type="submit" className="w-full py-4 bg-ngo-blue text-white text-lg font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors">
                        Secure Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
