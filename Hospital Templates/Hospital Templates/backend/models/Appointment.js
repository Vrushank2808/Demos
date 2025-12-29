const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    appointmentId: {
        type: String,
        unique: true
    },
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient'
    },
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
    },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department'
    },
    // For walk-in patients without account
    patientName: {
        type: String,
        required: true
    },
    patientEmail: {
        type: String,
        required: true
    },
    patientPhone: {
        type: String,
        required: true
    },
    appointmentDate: {
        type: Date,
        required: true
    },
    appointmentTime: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        default: 30 // minutes
    },
    type: {
        type: String,
        enum: ['consultation', 'follow-up', 'emergency', 'checkup', 'procedure'],
        default: 'consultation'
    },
    reason: {
        type: String
    },
    symptoms: [{
        type: String
    }],
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'],
        default: 'pending'
    },
    priority: {
        type: String,
        enum: ['normal', 'urgent', 'emergency'],
        default: 'normal'
    },
    notes: {
        type: String
    },
    diagnosis: {
        type: String
    },
    prescription: [{
        medicine: String,
        dosage: String,
        frequency: String,
        duration: String,
        instructions: String
    }],
    consultationFee: {
        type: Number
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'waived', 'insurance'],
        default: 'pending'
    },
    paymentMethod: {
        type: String,
        enum: ['cash', 'card', 'insurance', 'online'],
        default: 'cash'
    },
    reminderSent: {
        type: Boolean,
        default: false
    },
    followUpDate: {
        type: Date
    }
}, {
    timestamps: true
});

// Generate appointment ID before saving
appointmentSchema.pre('save', async function (next) {
    if (!this.appointmentId) {
        const count = await this.constructor.countDocuments();
        const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        this.appointmentId = `APT${date}${String(count + 1).padStart(4, '0')}`;
    }
    next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
