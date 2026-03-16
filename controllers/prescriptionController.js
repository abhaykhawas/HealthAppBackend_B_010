const Prescription = require('../models/Prescriptions');
const geminiService = require('../services/geminiServices');


const createPrescription = async (req, res) => {
    try{
        const { patientId, diagnosis, medications } = req.body;

        const aiReports = await geminiService(diagnosis, medications)

        const prescription = await Prescription.create({
            docotor: req.user.id,
            patient: patientId,
            diagnosis,
            medications,
            aiReports
        })

        res.status(200).json(prescription)
    }
    catch(err) {
        res.status(500).json({ message: "Error while creating the prescription" })
    }
}


module.exports = { createPrescription }