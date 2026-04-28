const express = require('express');
const router = express.Router();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder'
);

const isSupabaseConfigured =
  process.env.SUPABASE_URL &&
  process.env.SUPABASE_URL !== 'https://placeholder.supabase.co';

/* ─── Smarter mock AI that actually reads the question ─────────────── */
function getMockResponse(message) {
  const msg = message.toLowerCase();

  // Natural disaster / weather protection
  if (msg.includes('natural disaster') || msg.includes('flood') || msg.includes('cyclone') ||
    msg.includes('storm') || msg.includes('disaster') || msg.includes('hailstorm')) {
    return `🌧️ **Protecting Crops from Natural Disasters**\n\nHere are practical steps to protect your crops:\n\n• **Before a storm/flood**: Build bunds (small embankments) around fields to prevent waterlogging. Harvest mature crops early if a cyclone/heavy rain is forecast.\n• **Hailstorm protection**: Use hail nets (available at 50% subsidy under MIDH scheme). Windbreakers like bamboo rows reduce damage.\n• **After flooding**: Drain excess water immediately. Apply potassium nitrate (13-0-45) foliar spray to boost plant recovery. Fumigate soil with lime.\n• **Drought protection**: Mulching with straw or plastic reduces soil moisture loss by 40%.\n\n🏛️ **Government Help**: Apply for **PMFBY (Pradhan Mantri Fasal Bima Yojana)** — crop insurance at just 2% premium for Kharif crops. Visit pmfby.gov.in to register before sowing.`;
  }

  // Disease / pest / blight
  if (msg.includes('disease') || msg.includes('pest') || msg.includes('blight') ||
    msg.includes('fungus') || msg.includes('insect') || msg.includes('worm') ||
    msg.includes('bug') || msg.includes('aphid')) {
    return `🌿 **Crop Disease & Pest Management**\n\nCommon solutions based on your concern:\n\n• **Fungal diseases** (yellow spots, powdery mildew): Spray Mancozeb 75WP @ 2.5g/litre or Carbendazim @ 1g/litre every 10 days.\n• **Bacterial diseases** (leaf blight, wilting): Copper oxychloride @ 3g/litre + Streptomycin @ 0.5g/litre spray.\n• **Aphids/whiteflies**: Neem oil @ 5ml/litre is effective organically. Imidacloprid @ 0.5ml/litre for severe infestations.\n• **Organic option**: Mix 10g asafoetida (hing) + 100ml cow urine + 1L water — spray weekly as a natural repellent.\n\n📞 Call **Kisan Call Centre: 1800-180-1551** (free, 24/7) for specific pesticide advice.`;
  }

  // Water / irrigation / rain
  if (msg.includes('water') || msg.includes('irrigat') || msg.includes('rain') ||
    msg.includes('drought') || msg.includes('moisture')) {
    return `💧 **Irrigation & Water Management**\n\nKey recommendations:\n\n• **Drip irrigation** saves 40-60% water vs flood irrigation — best for vegetables and fruits.\n• **Sprinkler systems** suit wheat, groundnut, and soybean.\n• **Critical stages to irrigate**: germination (day 1-7), flowering (55-65 days), grain filling stage.\n• **Moisture check**: Insert a 6-inch stick into soil — if it comes out dry, time to irrigate.\n\n🏛️ **Free subsidy**: **PMKSY (Pradhan Mantri Krishi Sinchayee Yojana)** covers 55-75% cost of micro-irrigation systems. Apply at your District Agriculture Office.`;
  }

  // Government schemes / subsidy / loan
  if (msg.includes('scheme') || msg.includes('subsidy') || msg.includes('government') ||
    msg.includes('loan') || msg.includes('pm-kisan') || msg.includes('kisan') ||
    msg.includes('pmfby') || msg.includes('kcc')) {
    return `🏛️ **Government Schemes for Farmers**\n\nHere are the most useful schemes:\n\n• **PM-KISAN**: ₹6,000/year in 3 installments — direct bank transfer. Register at pmkisan.gov.in\n• **PMFBY**: Crop insurance at 2% premium (Kharif) / 1.5% (Rabi). Covers natural disasters, pests, diseases.\n• **KCC (Kisan Credit Card)**: Farm loans at just **4% interest** up to ₹3 lakh. Apply at nearest bank.\n• **PM-KUSUM**: Solar pump subsidies (60-75% off). Helps reduce electricity bills.\n• **Soil Health Card**: Free soil testing every 2 years from your KVK.\n\n📍 Visit your **Common Service Centre (CSC)** or **Krishi Seva Kendra** to apply for any scheme.`;
  }

  // Fertilizer / soil / nutrients
  if (msg.includes('fertilizer') || msg.includes('fertiliser') || msg.includes('soil') ||
    msg.includes('nutrient') || msg.includes('urea') || msg.includes('dap') ||
    msg.includes('npk') || msg.includes('manure') || msg.includes('compost')) {
    return `🌱 **Fertilizer & Soil Health Guide**\n\nBased on general best practices:\n\n• **Nitrogen (N)** — Promotes leafy growth. Source: Urea (46% N) @ 60kg/acre for wheat.\n• **Phosphorus (P)** — Root development. Source: DAP (18-46-0) @ 50kg/acre at sowing.\n• **Potassium (K)** — Disease resistance & fruit quality. Source: MOP (0-0-60) @ 30kg/acre.\n• **Organic matter**: Apply 4-5 tonne/acre farmyard manure before sowing. Improves water retention.\n• **Micronutrients**: Zinc deficiency is common — apply Zinc Sulphate @ 25kg/hectare.\n\n🆓 **Get a Free Soil Health Card** from your nearest Krishi Vigyan Kendra (KVK) for personalized fertilizer recommendations!`;
  }

  // Seed / sowing / planting
  if (msg.includes('seed') || msg.includes('sow') || msg.includes('plant') ||
    msg.includes('germination') || msg.includes('nursery') || msg.includes('transplant')) {
    return `🌾 **Sowing & Seed Management**\n\nKey tips for successful crop establishment:\n\n• **Seed treatment**: Soak seeds in fungicide (Thiram 3g/kg) 24 hours before sowing to prevent seed-borne diseases.\n• **Optimal time**: Kharif crops (June-July), Rabi crops (October-November), Zaid (February-March).\n• **Spacing matters**: Wheat — 22.5cm rows; Paddy — 20×15cm; Tomato — 60×45cm.\n• **Seed rate**: Wheat 100kg/ha, Rice 25kg/ha (transplanted), Maize 20kg/ha.\n• **Certified seeds**: Buy from government-approved shops for better germination (85%+).\n\n🛒 **PM Beej Gram Yojana** provides certified seeds at subsidized rates — ask your Agriculture Officer.`;
  }

  // Price / market / sell / mandi
  if (msg.includes('price') || msg.includes('market') || msg.includes('sell') ||
    msg.includes('mandi') || msg.includes('rate') || msg.includes('profit')) {
    return `📊 **Crop Price & Market Information**\n\nHow to get best prices for your produce:\n\n• **Check MSP (Minimum Support Price)**: Government sets MSP for 23 crops. Visit enam.gov.in for live mandi prices.\n• **eNAM platform**: Sell directly online via Electronic National Agriculture Market — no middlemen!\n• **Agmarknet**: agmarknet.gov.in shows daily prices at thousands of mandis across India.\n• **FPO (Farmer Producer Organizations)**: Join a local FPO to get better bargaining power and bulk prices.\n• **Cold storage**: For perishables, use government cold storage (NABARD subsidy available) to hold and sell at better price.\n\n📱 Download **Kisan Suvidha App** for live market rates on your mobile.`;
  }

  // Organic farming
  if (msg.includes('organic') || msg.includes('natural farming') || msg.includes('vermi') ||
    msg.includes('biofertilizer') || msg.includes('chemical free')) {
    return `🌿 **Organic Farming Guide**\n\nSwitching to or improving organic practices:\n\n• **Vermicompost**: 2-3 tonnes/acre improves soil structure and provides slow-release nutrients.\n• **Jeevamrit**: Mix 10kg cow dung + 10L cow urine + 2kg jaggery + 2kg gram flour + 200L water. Apply every 15 days.\n• **Green manure**: Grow and plough in Dhaincha or Sunhemp to add 60-100kg N/ha naturally.\n• **Biofertilizers**: Rhizobium (for legumes), Azotobacter (for other crops) — free nitrogen fixation.\n• **Natural pesticides**: Neem cake @ 200kg/acre improves soil and repels pests.\n\n🏛️ **Paramparagat Krishi Vikas Yojana (PKVY)** pays ₹50,000/hectare/3 years to farmers switching to organic. Apply at Agriculture Department.`;
  }

  // Temperature / weather / season
  if (msg.includes('temperature') || msg.includes('weather') || msg.includes('season') ||
    msg.includes('hot') || msg.includes('cold') || msg.includes('summer') || msg.includes('winter')) {
    return `🌡️ **Weather & Seasonal Crop Planning**\n\n• **Summer/Zaid (Feb-May)**: Grow cucumber, watermelon, bottle gourd, moong dal, sesame.\n• **Kharif (June-Oct)**: Paddy, maize, cotton, soybean, bajra, groundnut. Depends on monsoon rains.\n• **Rabi (Nov-Mar)**: Wheat, mustard, gram, peas, barley. Requires cool weather and mild irrigation.\n• **Heat stress**: Use shade nets (30-50%) for vegetables in summer. Mulching keeps soil cool.\n• **Cold damage**: Cover plants with polythene tunnels during frost. Irrigate before frost (wet soil holds heat).\n\n📱 Check **Meghdoot App** (IMD) for 5-day hyperlocal weather forecasts for farmers — free!`;
  }

  // Yield improvement / production
  if (msg.includes('yield') || msg.includes('production') || msg.includes('output') ||
    msg.includes('increase') || msg.includes('improve') || msg.includes('better harvest')) {
    return `📈 **Improving Crop Yield**\n\nEvidence-based practices to boost yield by 20-40%:\n\n• **Soil testing first**: Know your soil before anything else — get Soil Health Card free from KVK.\n• **Quality seeds**: Certified hybrid seeds give 15-25% more yield than farm-saved seeds.\n• **Right plant population**: Thin overcrowded plants; crowding reduces yield due to competition.\n• **Integrated Nutrient Management**: Combine 50% chemical fertilizer + 50% organic for best results.\n• **Timely operations**: Delayed sowing or late harvesting can reduce yield by 10-30%.\n• **Crop rotation**: Legumes → cereals rotation naturally improves soil nitrogen.\n\n🔬 Contact your nearest **Krishi Vigyan Kendra (KVK)** for free farm visits and demonstrations.`;
  }

  // Default — still relevant and farming-focused
  return `🌾 **KrishiAI Agricultural Advisory**\n\nThank you for your question about: "${message.length > 60 ? message.substring(0, 57) + '...' : message}"\n\nHere are some general farming best practices:\n\n• **Soil health**: Test your soil every 2 years — get a free Soil Health Card from your KVK.\n• **Water management**: Drip irrigation saves 40-60% water compared to flood irrigation.\n• **Integrated Pest Management**: Combine organic and chemical methods for effective pest control.\n• **Government support**: PM-KISAN, PMFBY, and KCC schemes provide direct financial help.\n\n💡 **For a more specific answer**, please describe:\n1. Which crop you are growing\n2. The specific problem or question\n3. Your state/region in India\n\n📞 **Kisan Call Centre**: 1800-180-1551 (free, 7am-10pm all days)`;
}

/* ─── Gemini AI (used when API key is set) ─────────────────────────── */
async function getGeminiResponse(message, language = 'en') {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'placeholder-gemini-key') {
    return getMockResponse(message);
  }

  try {
    const { GoogleGenerativeAI } = require('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const langInstructions = {
      hi: 'हिंदी में जवाब दें।',
      kn: 'ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರ ನೀಡಿ.',
      en: 'Reply in English.',
    };

    const systemPrompt = `You are KrishiAI, an expert agricultural advisor for Indian farmers. 
Always answer the EXACT question asked. Be specific, practical, and helpful.
Mention relevant Indian government schemes where applicable.
Use simple language. Structure your answer with bullet points.
${langInstructions[language] || langInstructions.en}
Keep response under 400 words.`;

    const chat = model.startChat({
      history: [],
      generationConfig: { maxOutputTokens: 600, temperature: 0.7 },
    });

    const result = await chat.sendMessage(`${systemPrompt}\n\nFarmer question: ${message}`);
    return result.response.text();
  } catch (error) {
    console.error('Gemini API error:', error.message);
    return getMockResponse(message);
  }
}

/* ─── POST /api/chat ────────────────────────────────────────────────── */
router.post('/', async (req, res) => {
  try {
    const { message, language = 'en', userId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await getGeminiResponse(message.trim(), language);

    // Save to Supabase if real credentials exist and userId provided
    if (userId && isSupabaseConfigured) {
      try {
        await supabase.from('chat_history').insert({
          user_id: userId,
          message: message.trim(),
          response,
          language,
          created_at: new Date().toISOString(),
        });
      } catch (dbErr) {
        console.warn('Could not save chat history:', dbErr.message);
      }
    }

    res.json({
      success: true,
      response,
      language,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Chat route error:', error);
    res.status(500).json({ error: 'Failed to get AI response', message: error.message });
  }
});

module.exports = router;
