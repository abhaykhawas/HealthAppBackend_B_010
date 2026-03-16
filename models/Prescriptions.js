const mongoose = require('mongoose')

const prescriptionSchema = new mongoose.Schema({
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    diagnosis: String,
    medications: [
        {
            name: String,
            dosage: String,
            timing: String,
            duration: String,
            storageTemp: String
        }
    ],
    aiReports: {
        medicationSchedule: String,
        dietRecomendation: String
    } 
}, { timestamps: true })

module.exports = mongoose.model('Prescription', prescriptionSchema)