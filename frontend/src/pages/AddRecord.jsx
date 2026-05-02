import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const INITIAL_DATA = {
    fullName: '', age: '', gender: '',
    houseNameOrNumber: '', wardNumber: '', villageOrPanchayat: '', numberOfFamilyMembers: '',
    occupation: '', incomeRange: '', educationLevel: '',
    phoneNumber: '', consentAgreed: false
};

const AddRecord = () => {
    const [formData, setFormData] = useState(INITIAL_DATA);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            await axios.post('http://localhost:5000/api/records', formData);
            setSubmitted(true); 
        } catch (error) {
            console.error('Submission error', error);
            setError('Failed to save data. Please check your connection and try again.');
        }
    };

    const resetForm = () => {
        setFormData(INITIAL_DATA);
        setSubmitted(false);
    };

    if (submitted) {
        return (
            <div className="max-w-md mx-auto p-4 py-8">
                <div className="bg-white rounded-2xl shadow-xl p-10 text-center border border-gray-100">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-ngo-green" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Data Saved Successfully</h2>
                    <p className="text-gray-500 mb-8">
                        The record has been securely added to the database.
                    </p>
                    <div className="flex flex-col space-y-3">
                        <button onClick={resetForm} className="btn-primary">
                            Add Another Record
                        </button>
                        <Link to="/" className="btn-secondary flex items-center justify-center">
                            Back to Directory
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto p-4 py-8">
            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 font-medium">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-6 space-y-8">
                
                {/* Personal Details */}
                <div className="space-y-5">
                    <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">Personal Details</h2>
                    
                    <div>
                        <label>Full Name *</label>
                        <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} placeholder="Enter full name" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label>Age *</label>
                            <input type="number" name="age" required value={formData.age} onChange={handleChange} placeholder="e.g. 35" />
                        </div>
                        <div>
                            <label>Gender *</label>
                            <select name="gender" required value={formData.gender} onChange={handleChange}>
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Household Details */}
                <div className="space-y-5">
                    <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">Household Details</h2>
                    
                    <div>
                        <label>House Name / Number *</label>
                        <input type="text" name="houseNameOrNumber" required value={formData.houseNameOrNumber} onChange={handleChange} />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label>Ward Number *</label>
                            <input type="text" name="wardNumber" required value={formData.wardNumber} onChange={handleChange} />
                        </div>
                        <div>
                            <label>Village / Panchayat *</label>
                            <input type="text" name="villageOrPanchayat" required value={formData.villageOrPanchayat} onChange={handleChange} />
                        </div>
                    </div>

                    <div>
                        <label>Number of Family Members *</label>
                        <input type="number" name="numberOfFamilyMembers" required value={formData.numberOfFamilyMembers} onChange={handleChange} />
                    </div>
                </div>

                {/* Socio-Economic Details */}
                <div className="space-y-5">
                    <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">Socio-Economic</h2>
                    
                    <div>
                        <label>Primary Occupation *</label>
                        <input type="text" name="occupation" required value={formData.occupation} onChange={handleChange} placeholder="e.g. Farmer, Teacher" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label>Income Range *</label>
                            <select name="incomeRange" required value={formData.incomeRange} onChange={handleChange}>
                                <option value="">Select Range</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                        <div>
                            <label>Highest Education Level *</label>
                            <select name="educationLevel" required value={formData.educationLevel} onChange={handleChange}>
                                <option value="">Select Level</option>
                                <option value="None">None</option>
                                <option value="Primary">Primary</option>
                                <option value="Secondary">Secondary</option>
                                <option value="Higher Secondary">Higher Secondary</option>
                                <option value="Graduate">Graduate</option>
                                <option value="Post Graduate">Post Graduate</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Additional Info */}
                <div className="space-y-5">
                    <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">Additional Info</h2>
                    
                    <div>
                        <label>Phone Number (Optional)</label>
                        <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="e.g. 9876543210" />
                    </div>
                </div>

                {/* Submit Area */}
                <div className="pt-4 border-t border-gray-100 space-y-6">
                    <label className="flex items-start space-x-3 cursor-pointer">
                        <input 
                            type="checkbox" 
                            name="consentAgreed" 
                            required
                            checked={formData.consentAgreed} 
                            onChange={handleChange}
                            className="mt-1 w-5 h-5 text-ngo-green rounded focus:ring-ngo-green border-gray-300"
                        />
                        <span className="text-sm text-gray-600 leading-tight font-normal">
                            I confirm that the data provided is accurate and I agree to provide this data for NGO/community development purposes. *
                        </span>
                    </label>

                    <button 
                        type="submit" 
                        disabled={!formData.consentAgreed}
                        className={`btn-primary w-full py-4 text-lg font-bold flex items-center justify-center ${!formData.consentAgreed && 'opacity-50 cursor-not-allowed'}`}
                    >
                        Submit Data
                    </button>
                </div>

            </form>
        </div>
    );
};

export default AddRecord;
