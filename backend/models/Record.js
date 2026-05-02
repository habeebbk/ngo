const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
    // Step 1: Personal Details
    fullName: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    
    // Step 2: Household Details
    houseNameOrNumber: { type: String, required: true },
    wardNumber: { type: String, required: true },
    villageOrPanchayat: { type: String, required: true },
    numberOfFamilyMembers: { type: Number, required: true },
    
    // Step 3: Socio-Economic Details
    occupation: { type: String, required: true },
    incomeRange: { type: String, required: true }, // low, medium, high
    educationLevel: { type: String, required: true },
    
    // Step 4: Additional Info
    phoneNumber: { type: String },
    photoUrl: { type: String }, // optional, for later use
    gpsLocation: {
        lat: { type: Number },
        lng: { type: Number }
    },
    
    // System fields
    consentAgreed: { type: Boolean, required: true, default: true },
    createdAt: { type: Date, default: Date.now },
    offlineId: { type: String } // To handle sync and prevent duplicates
});

module.exports = mongoose.model('Record', recordSchema);
