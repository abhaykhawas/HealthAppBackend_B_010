const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

exports.generateAIReport = async (diagnosis, medications) => {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const medText = medications.map((med) => (
        `Medicine: ${med.name}, Dosage: ${med.dosage}, Timings: ${med.timings}, Duration : ${med.duration}`
    )).join("/n");

    const prompt = `
    You are a medical Assitant AI.

    Diagonosis : ${diagnosis}

    Medication : ${medText}

    Generate:
    1. Clear Medication Schedule for Patient
    2. Simple dietary guidelines (What to eat and avoid)

    Return response in JSON format:
    {
        "medicationSchedule" : "...",
        "dietRecomendation": "..."
    }
    `

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text()

    try{
        return JSON.parse(text)
    }
    catch(err){
        return {
            medicationSchedule: text,
            dietRecomendation: "Follow doctor's advice"
        }
    }
}