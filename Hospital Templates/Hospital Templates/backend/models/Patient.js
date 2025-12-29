const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    patientId: {
        type: String,
        unique: true
    },
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
    },
    bloodGroup: {
        type: String,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    address: {
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: { type: String, default: 'USA' }
    },
    emergencyContact: {
        name: String,
        relationship: String,
        phone: String
    },
    insurance: {
        provider: String,
        policyNumber: String,
        groupNumber: String
    },
    medicalHistory: [{
        condition: String,
        diagnosedDate: Date,
        status: { type: String, enum: ['active', 'resolved', 'chronic'] },
        notes: String
    }],
    allergies: [{
        type: String
    }],
    medications: [{
        name: String,
        dosage: String,
        frequency: String,
        startDate: Date
    }],
    status: {
        type: String,
        enum: ['active', 'inactive', 'deceased'],
        default: 'active'
    },
    totalVisits: {
        type: Number,
        default: 0
    },
    totalSpent: {
        type: Number,
        default: 0
    },
    lastVisit: {
        type: Date
    },
    notes: {
        type: String
    }
}, {
    timestamps: true
});

// Generate patient ID before saving
patientSchema.pre('save', async function (next) {
    if (!this.patientId) {
        const count = await this.constructor.countDocuments();
        this.patientId = `PT${String(count + 1).padStart(6, '0')}`;
    }
    next();
});

// Virtual for full name
patientSchema.virtual('fullName').get(function () {
    return `${this.firstName} ${this.lastName}`;
});

// Virtual for age
patientSchema.virtual('age').get(function () {
    if (!this.dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
});

module.exports = mongoose.model('Patient', patientSchema);
