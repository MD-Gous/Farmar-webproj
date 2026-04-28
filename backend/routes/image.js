const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder'
);

const isSupabaseConfigured =
  process.env.SUPABASE_URL &&
  process.env.SUPABASE_URL !== 'https://placeholder.supabase.co';

// In-memory storage for demo
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error('Only image files (jpg, png, webp) are allowed'));
  }
});

// Detailed mock disease diagnoses
const diseaseDatabase = [
  {
    name: 'Late Blight',
    hindi: 'पछेती झुलसा रोग',
    crop: 'Potato / Tomato',
    confidence: 92,
    cause: 'Phytophthora infestans (water mould)',
    symptoms: 'Dark brown water-soaked lesions on leaves, white fungal growth on underside, rapid tissue death',
    severity: 'high',
    treatment: [
      'Apply Mancozeb 75% WP @ 2g/litre water',
      'Spray Metalaxyl + Mancozeb (Ridomil Gold) @ 2.5g/litre',
      'Remove and destroy infected plant parts',
      'Improve field drainage to reduce humidity'
    ],
    prevention: 'Use certified disease-free seed, maintain proper spacing, avoid overhead irrigation',
    organicOption: 'Spray Trichoderma viride @ 5g/litre + Pseudomonas fluorescens @ 5ml/litre',
    scheme: 'PM Fasal Bima Yojana (PMFBY) covers this disease – File claim within 72 hours of crop loss'
  },
  {
    name: 'Powdery Mildew',
    hindi: 'चूर्णिल आसिता',
    crop: 'Wheat / Mustard / Grapes',
    confidence: 88,
    cause: 'Erysiphe graminis (fungal pathogen)',
    symptoms: 'White powdery coating on leaf surface, yellowing, premature leaf drop, stunted growth',
    severity: 'medium',
    treatment: [
      'Spray Sulphur 80% WP @ 3g/litre water',
      'Apply Propiconazole 25% EC @ 1ml/litre',
      'Use Wettable Sulphur (Sulfex) @ 3g/litre',
      'Spray during cooler hours (early morning)'
    ],
    prevention: 'Maintain proper plant spacing, avoid excess nitrogen, choose resistant varieties',
    organicOption: 'Spray baking soda solution (5g/litre) or neem oil @ 5ml/litre every 7 days',
    scheme: 'Soil Health Card Scheme – Get free soil testing to prevent nutrient imbalances'
  },
  {
    name: 'Brown Leaf Rust',
    hindi: 'भूरी पत्ती जंग',
    crop: 'Wheat / Barley',
    confidence: 85,
    cause: 'Puccinia triticina (fungal rust)',
    symptoms: 'Small orange-brown pustules on upper leaf surface, yellowing around pustules',
    severity: 'high',
    treatment: [
      'Apply Propiconazole 25% EC @ 1ml/litre water',
      'Spray Trifloxystrobin + Propiconazole @ 0.5ml/litre',
      'Follow up with second spray after 15 days',
      'Do not irrigate for 48 hours after spraying'
    ],
    prevention: 'Sow early (October 15-25), use rust-resistant varieties like HD-2967, PBW-550',
    organicOption: 'Apply Pseudomonas fluorescens @ 10ml/litre as preventive spray',
    scheme: 'PM-KISAN scheme provides ₹6,000/year to help cover treatment costs'
  },
  {
    name: 'Aphid Infestation',
    hindi: 'माहू कीट',
    crop: 'Mustard / Wheat / Vegetables',
    confidence: 94,
    cause: 'Brevicoryne brassicae / Lipaphis erysimi (soft-bodied insects)',
    symptoms: 'Clusters of small green/black insects on new shoots, sticky honeydew, yellowing, curled leaves',
    severity: 'medium',
    treatment: [
      'Spray Imidacloprid 17.8% SL @ 0.5ml/litre water',
      'Apply Thiamethoxam 25% WG @ 0.3g/litre',
      'Spray in early morning when insects are active',
      'Remove heavily infested shoots'
    ],
    prevention: 'Monitor field weekly, use yellow sticky traps, maintain beneficial insects',
    organicOption: 'Spray neem oil @ 5ml/litre or soap water solution (5g soap/litre) every 5 days',
    scheme: 'Pradhan Mantri Fasal Bima Yojana covers pest-related crop losses'
  }
];

function getDiagnosis(filename) {
  const randomIndex = Math.floor(Math.random() * diseaseDatabase.length);
  return diseaseDatabase[randomIndex];
}

// POST /api/image/analyze
router.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided.' });
    }

    const { userId } = req.body;
    const diagnosis = getDiagnosis(req.file.originalname);
    const diagnosisResult = {
      ...diagnosis,
      analyzedAt: new Date().toISOString()
    };

    // Save to Supabase
    if (userId && isSupabaseConfigured) {
      try {
        await supabase.from('diagnosis_history').insert({
          user_id: userId,
          diagnosis_name: diagnosis.name,
          hindi_name: diagnosis.hindi,
          crop: diagnosis.crop,
          confidence: diagnosis.confidence,
          severity: diagnosis.severity,
          treatment: diagnosis.treatment,
          created_at: diagnosisResult.analyzedAt
        });
      } catch (dbErr) {
        console.warn('Could not save diagnosis history:', dbErr.message);
      }
    }

    res.json({
      success: true,
      filename: req.file.originalname,
      diagnosis: diagnosisResult
    });
  } catch (error) {
    console.error('Image analysis error:', error);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

module.exports = router;
