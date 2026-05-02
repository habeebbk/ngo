import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Search, MapPin, Users, Download, Filter, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
    const [records, setRecords] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRecords = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }

            try {
                const res = await axios.get('http://localhost:5000/api/records', {
                    headers: { 'x-auth-token': token }
                });
                setRecords(res.data);
            } catch (err) {
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                }
            }
        };

        fetchRecords();
    }, [navigate]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this record?')) return;
        
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/records/${id}`, {
                headers: { 'x-auth-token': token }
            });
            setRecords(records.filter(r => r._id !== id));
        } catch (err) {
            console.error('Delete failed', err);
        }
    };

    const exportToCSV = () => {
        if (records.length === 0) return;
        const headers = ['Full Name', 'Age', 'Gender', 'Village', 'Ward', 'Occupation', 'Income', 'Education'];
        const csvRows = [];
        csvRows.push(headers.join(','));

        for (const row of records) {
            const values = [
                `"${row.fullName}"`,
                row.age,
                `"${row.gender}"`,
                `"${row.villageOrPanchayat}"`,
                `"${row.wardNumber}"`,
                `"${row.occupation}"`,
                `"${row.incomeRange}"`,
                `"${row.educationLevel}"`
            ];
            csvRows.push(values.join(','));
        }

        const csvData = csvRows.join('\n');
        const blob = new Blob([csvData], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', 'ngo_village_data.csv');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const filteredRecords = records.filter(record => 
        record.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.villageOrPanchayat.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalFamilies = records.length;
    const totalPeople = records.reduce((acc, curr) => acc + (curr.numberOfFamilyMembers || 1), 0);

    return (
        <div className="max-w-6xl mx-auto p-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                    <p className="text-gray-500 mt-1">Manage and export collected field data.</p>
                </div>
                <button onClick={exportToCSV} className="flex items-center px-4 py-2 bg-ngo-green text-white font-semibold rounded-lg shadow hover:bg-ngo-dark transition-colors">
                    <Download className="w-5 h-5 mr-2" /> Export to CSV
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="w-12 h-12 bg-blue-50 text-ngo-blue rounded-full flex items-center justify-center mr-4">
                        <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-500">Total Families</p>
                        <p className="text-2xl font-bold text-gray-800">{totalFamilies}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="w-12 h-12 bg-green-50 text-ngo-green rounded-full flex items-center justify-center mr-4">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-500">Total Individuals Covered</p>
                        <p className="text-2xl font-bold text-gray-800">{totalPeople}</p>
                    </div>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="bg-white p-4 rounded-t-2xl border border-b-0 border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                    <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search by name or village..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 p-3 w-full border-gray-200 rounded-xl"
                    />
                </div>
                <div className="flex items-center space-x-2 text-gray-500 font-medium w-full md:w-auto">
                    <Filter className="w-5 h-5" />
                    <span>Filter</span>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-b-2xl shadow-sm border border-gray-100 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                            <th className="p-4 font-semibold">Name</th>
                            <th className="p-4 font-semibold">Location</th>
                            <th className="p-4 font-semibold">Details</th>
                            <th className="p-4 font-semibold">Socio-Economic</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {filteredRecords.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-gray-500">No records found.</td>
                            </tr>
                        ) : (
                            filteredRecords.map(record => (
                                <tr key={record._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                    <td className="p-4">
                                        <div className="font-bold text-gray-800">{record.fullName}</div>
                                        <div className="text-xs text-gray-500">{record.age} yrs • {record.gender}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="font-medium text-gray-700">{record.villageOrPanchayat}</div>
                                        <div className="text-xs text-gray-500">Ward {record.wardNumber} • {record.houseNameOrNumber}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-gray-700">{record.numberOfFamilyMembers} Members</div>
                                        {record.phoneNumber && <div className="text-xs text-gray-500">{record.phoneNumber}</div>}
                                    </td>
                                    <td className="p-4">
                                        <div className="text-gray-700">{record.occupation}</div>
                                        <div className="text-xs text-gray-500">{record.incomeRange} Income • {record.educationLevel}</div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => handleDelete(record._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
