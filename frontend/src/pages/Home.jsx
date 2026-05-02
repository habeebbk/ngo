import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { PlusCircle, MapPin, Users, Briefcase } from 'lucide-react';

const Home = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/records`);
            setRecords(res.data);
        } catch (err) {
            console.error('Failed to fetch records', err);
        }
        setLoading(false);
    };

    return (
        <div className="max-w-4xl mx-auto p-4 py-8">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Village Directory</h1>
                    <p className="text-gray-500 mt-1">Overview of collected household data.</p>
                </div>
                <Link to="/add" className="btn-primary w-full sm:w-auto px-6 py-3 flex items-center justify-center m-0">
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Add Person / Family
                </Link>
            </div>

            {loading ? (
                <div className="text-center py-10 text-gray-500 font-medium animate-pulse">
                    Loading records...
                </div>
            ) : records.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
                    <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-700 mb-2">No Records Found</h2>
                    <p className="text-gray-500 mb-6">Start collecting data by adding your first family.</p>
                    <Link to="/add" className="btn-primary inline-flex px-6 py-3 w-auto items-center">
                        <PlusCircle className="w-5 h-5 mr-2" /> Add Data
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {records.map((record) => (
                        <div key={record._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-bold text-gray-800 mb-1">{record.fullName}</h3>
                            <div className="text-sm text-gray-500 mb-4">{record.age} years old • {record.gender}</div>
                            
                            <div className="space-y-2">
                                <div className="flex items-start text-gray-600 text-sm">
                                    <MapPin className="w-4 h-4 mr-2 mt-0.5 text-ngo-green flex-shrink-0" />
                                    <span>
                                        {record.houseNameOrNumber}, Ward {record.wardNumber}<br/>
                                        {record.villageOrPanchayat}
                                    </span>
                                </div>
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Users className="w-4 h-4 mr-2 text-ngo-green flex-shrink-0" />
                                    <span>{record.numberOfFamilyMembers} Family Members</span>
                                </div>
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Briefcase className="w-4 h-4 mr-2 text-ngo-green flex-shrink-0" />
                                    <span>{record.occupation}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
