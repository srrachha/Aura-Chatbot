// Mock Dialogflow content for local demonstration
const intents = [
    {
        "name": "PCOS_Management",
        "trainingPhrases": ["pcos", "pcos diet", "pcos routine", "polycystic"],
        "responses": ["For PCOS management, a Low GI diet is highly recommended. Focus on whole grains, leafy greens, and lean proteins. Regular moderate exercise like brisk walking or yoga helps balance insulin levels."]
    },
    {
        "name": "Pregnancy_Wellness",
        "trainingPhrases": ["pregnancy", "pregnant", "expecting", "maternity"],
        "responses": ["During pregnancy, ensure you consume enough folic acid, iron, and calcium. Leafy greens, citrus fruits, and dairy are great. Avoid raw fish and unpasteurized dairy. Light prenatal yoga is excellent for staying active."]
    },
    {
        "name": "Menopause_Support",
        "trainingPhrases": ["menopause", "hot flashes", "perimenopause"],
        "responses": ["To support your body during menopause, include calcium-rich foods and Vitamin D for bone health. Phytoestrogens found in soy and flaxseeds may help with hot flashes. Regular strength training is also beneficial."]
    },
    {
        "name": "Menstrual_Health",
        "trainingPhrases": ["period", "menstrual", "cramps", "cycle"],
        "responses": ["During your cycle, magnesium-rich foods like dark chocolate and bananas can help with cramps. Staying hydrated and light stretching or walking can also provide relief. Tracking your cycle helps predict energy shifts."]
    },
    {
        "name": "Skin_Hair_Care",
        "trainingPhrases": ["skin", "hair", "glowing", "acne"],
        "responses": ["Healthy skin and hair start from within. Omega-3 fatty acids (walnuts, salmon) and antioxidants (berries) are key. A consistent evening routine with proper hydration works wonders for skin repair."]
    },
    {
        "name": "Sleep_Hygiene",
        "trainingPhrases": ["sleep", "bedtime", "insomnia", "tired"],
        "responses": ["Better sleep starts with a consistent routine. Avoid screens 30 minutes before bed, keep your room cool, and try calming activities like reading or a warm bath. Herbal teas like chamomile can also help."]
    },
    {
        "name": "Stress_Management",
        "trainingPhrases": ["stress", "anxiety", "relaxed", "mental health"],
        "responses": ["Stress management is vital. Practice deep breathing, daily meditation, or spending time in nature. Don't hesitate to reach out for professional support if you're feeling overwhelmed."]
    },
    {
        "name": "Iron_Vitality",
        "trainingPhrases": ["iron", "anemic", "fatigue", "energy"],
        "responses": ["If you're feeling fatigued, you might need more iron. Include spinach, lentils, and red meat (if applicable) in your diet. Pair with Vitamin C (like lemon juice) for better absorption."]
    },
    {
        "name": "Hydration_Metabolism",
        "trainingPhrases": ["water", "hydration", "metabolism", "detox"],
        "responses": ["Aim for 2-3 liters of water daily. Start your morning with a glass of warm lemon water to kickstart your metabolism. Small, frequent meals can also help maintain steady energy levels throughout the day."]
    }
];

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(text, isBot = true) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(isBot ? 'bot-message' : 'user-message');
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getResponse(query) {
    const q = query.toLowerCase();
    const found = intents.find(intent => 
        intent.trainingPhrases.some(phrase => q.includes(phrase))
    );
    
    if (found) {
        return found.responses[0];
    } else {
        return "I'm not sure about that. I can help with PCOS, pregnancy, menopause, menstrual health, skin care, sleep, stress, iron intake, and hydration. Try asking about one of those!";
    }
}

function handleSend() {
    const text = userInput.value.trim();
    if (text) {
        addMessage(text, false);
        userInput.value = '';
        
        // Simulate bot typing
        setTimeout(() => {
            const response = getResponse(text);
            addMessage(response, true);
        }, 600);
    }
}

function sendSuggested(text) {
    addMessage(text, false);
    setTimeout(() => {
        const response = getResponse(text);
        addMessage(response, true);
    }, 600);
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});
