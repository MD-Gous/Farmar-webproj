const express = require('express');
const router = express.Router();

const schemes = [
  {
    id: 1,
    name: 'PM-KISAN',
    fullName: 'Pradhan Mantri Kisan Samman Nidhi',
    hindi: 'प्रधानमंत्री किसान सम्मान निधि',
    category: 'income',
    benefit: '₹6,000/year',
    description: 'Direct income support of ₹6,000 per year to all landholding farmer families, paid in 3 equal installments of ₹2,000 directly to bank accounts.',
    eligibility: 'All small and marginal farmers with cultivable land holding up to 2 hectares.',
    documents: ['Aadhaar Card', 'Land Records (Khasra/Khatauni)', 'Bank Account Details'],
    howToApply: 'Apply online at pmkisan.gov.in or visit nearest CSC (Common Service Centre)',
    link: 'https://pmkisan.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2019,
    color: '#10b981',
    icon: '💰'
  },
  {
    id: 2,
    name: 'PMFBY',
    fullName: 'Pradhan Mantri Fasal Bima Yojana',
    hindi: 'प्रधानमंत्री फसल बीमा योजना',
    category: 'insurance',
    benefit: 'Crop insurance at 2% premium (Kharif)',
    description: 'Comprehensive crop insurance covering natural calamities, pests, and diseases. Premium as low as 2% for Kharif, 1.5% for Rabi crops.',
    eligibility: 'All farmers growing notified crops in notified areas. Mandatory for loanee farmers.',
    documents: ['Aadhaar Card', 'Land Records', 'Bank Account', 'Sowing Certificate'],
    howToApply: 'Through banks, CSC, or online at pmfby.gov.in. Apply before cutoff date.',
    link: 'https://pmfby.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2016,
    color: '#3b82f6',
    icon: '🛡️'
  },
  {
    id: 3,
    name: 'KCC',
    fullName: 'Kisan Credit Card',
    hindi: 'किसान क्रेडिट कार्ड',
    category: 'credit',
    benefit: 'Loans at 4% interest rate',
    description: 'Flexible credit for agricultural needs including crop cultivation, post-harvest expenses, maintenance of farm assets, and family consumption needs.',
    eligibility: 'Farmers, sharecroppers, oral lessees, tenant farmers, SHG/JLG members.',
    documents: ['Aadhaar Card', 'PAN Card', 'Land Records', 'Passport Photo'],
    howToApply: 'Visit any Commercial/Cooperative/Regional Rural Bank. Apply online at banks website.',
    link: 'https://www.nabard.org/content1.aspx?id=572',
    ministry: 'Ministry of Finance / NABARD',
    launchYear: 1998,
    color: '#f59e0b',
    icon: '💳'
  },
  {
    id: 4,
    name: 'PM-KUSUM',
    fullName: 'Pradhan Mantri Kisan Urja Suraksha evam Utthan Mahabhiyan',
    hindi: 'प्रधानमंत्री कुसुम योजना',
    category: 'energy',
    benefit: '60-90% subsidy on solar pumps',
    description: 'Provides solar energy to farmers for irrigation, reduces diesel costs, and enables farmers to sell surplus electricity to DISCOMs.',
    eligibility: 'All farmers, cooperatives, water user associations, panchayats.',
    documents: ['Aadhaar Card', 'Land Records', 'Bank Account', 'Electricity Bill (if applicable)'],
    howToApply: 'Apply through State Nodal Agencies (SNA) or MNREs website.',
    link: 'https://mnre.gov.in/solar/pm-kusum',
    ministry: 'Ministry of New and Renewable Energy',
    launchYear: 2019,
    color: '#f97316',
    icon: '☀️'
  },
  {
    id: 5,
    name: 'PMKSY',
    fullName: 'Pradhan Mantri Krishi Sinchayee Yojana',
    hindi: 'प्रधानमंत्री कृषि सिंचाई योजना',
    category: 'irrigation',
    benefit: '55% subsidy on drip/sprinkler',
    description: '"More Crop Per Drop" – Expanding irrigation coverage, improving water use efficiency through micro-irrigation (drip & sprinkler systems).',
    eligibility: 'All farmers. SC/ST and small/marginal farmers get higher subsidies (45% state + 10% farmer).',
    documents: ['Aadhaar Card', 'Land Records', 'Bank Account', 'Project Plan'],
    howToApply: 'Apply through State Agriculture Department or Horticulture Department.',
    link: 'https://pmksy.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2015,
    color: '#06b6d4',
    icon: '💧'
  },
  {
    id: 6,
    name: 'SHC',
    fullName: 'Soil Health Card Scheme',
    hindi: 'मृदा स्वास्थ्य कार्ड योजना',
    category: 'technology',
    benefit: 'Free soil testing every 2 years',
    description: 'Provides farmers with soil health cards showing soil nutrient status and recommended doses of nutrients for improved soil health and fertility.',
    eligibility: 'All farmers across India. Free of cost.',
    documents: ['Aadhaar Card', 'Land location details'],
    howToApply: 'Contact nearest Krishi Vigyan Kendra (KVK) or Agriculture Department office.',
    link: 'https://soilhealth.dac.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2015,
    color: '#8b5cf6',
    icon: '🔬'
  },
  {
    id: 7,
    name: 'e-NAM',
    fullName: 'National Agriculture Market',
    hindi: 'राष्ट्रीय कृषि बाजार',
    category: 'market',
    benefit: 'Online trading – better prices',
    description: 'Pan-India electronic trading portal for agricultural commodities. Enables farmers to sell produce online to buyers across the country for better prices.',
    eligibility: 'All farmers who want to sell their produce online.',
    documents: ['Aadhaar Card', 'Bank Account', 'Produce Details'],
    howToApply: 'Register at enam.gov.in or through nearest APMC/mandi.',
    link: 'https://enam.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2016,
    color: '#ec4899',
    icon: '🏪'
  },
  {
    id: 8,
    name: 'PKVY',
    fullName: 'Paramparagat Krishi Vikas Yojana',
    hindi: 'परम्परागत कृषि विकास योजना',
    category: 'organic',
    benefit: '₹50,000/hectare for organic farming',
    description: 'Promotes organic farming through cluster approach. Provides financial assistance for organic inputs, certification, and marketing of organic produce.',
    eligibility: 'Farmer clusters of minimum 50 farmers covering 50 acres. Voluntary adoption.',
    documents: ['Aadhaar Card', 'Land Records', 'Group formation documents'],
    howToApply: 'Through State Agriculture Departments or FPOs (Farmer Producer Organizations).',
    link: 'https://pgsindia-ncof.gov.in/PKVY/Index.aspx',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2015,
    color: '#84cc16',
    icon: '🌿'
  },
  {
    id: 9,
    name: 'RKVY',
    fullName: 'Rashtriya Krishi Vikas Yojana',
    hindi: 'राष्ट्रीय कृषि विकास योजना',
    category: 'development',
    benefit: 'Grants for agriculture projects',
    description: 'State-level grants for agricultural development, infrastructure, and diversification. Covers horticulture, fisheries, livestock, and agri-business.',
    eligibility: 'Farmers, SHGs, FPOs, agri-entrepreneurs through state government projects.',
    documents: ['Project Proposal', 'Identity Documents', 'Land Records'],
    howToApply: 'Through State Agriculture Department and State Level Sanctioning Committee.',
    link: 'https://rkvy.nic.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2007,
    color: '#14b8a6',
    icon: '🏗️'
  },
  {
    id: 10,
    name: 'ATMA',
    fullName: 'Agricultural Technology Management Agency',
    hindi: 'कृषि प्रौद्योगिकी प्रबंधन एजेंसी',
    category: 'technology',
    benefit: 'Free farm training & demonstrations',
    description: 'Provides extension services, farm demonstrations, training programs, and connects farmers with latest agricultural technologies and research.',
    eligibility: 'All farmers. Priority to small, marginal, SC/ST and women farmers.',
    documents: ['Aadhaar Card', 'Farmer ID'],
    howToApply: 'Contact nearest Block Technology Team (BTT) or Krishi Vigyan Kendra.',
    link: 'https://atma-dac.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2005,
    color: '#6366f1',
    icon: '🎓'
  },
  {
    id: 11,
    name: 'MIDH',
    fullName: 'Mission for Integrated Development of Horticulture',
    hindi: 'बागवानी के एकीकृत विकास के लिए मिशन',
    category: 'horticulture',
    benefit: 'Up to 50% subsidy on horticulture',
    description: 'Promotes holistic development of horticulture sector including fruits, vegetables, roots, tubers, mushrooms, spices, flowers, and plantation crops.',
    eligibility: 'Farmers interested in horticulture. Priority to hill areas and backward regions.',
    documents: ['Aadhaar Card', 'Land Records', 'Horticultural crop plan'],
    howToApply: 'Through State Horticulture Department or NHB (National Horticulture Board).',
    link: 'https://midh.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2014,
    color: '#f43f5e',
    icon: '🍎'
  },
  {
    id: 12,
    name: 'NMSA',
    fullName: 'National Mission for Sustainable Agriculture',
    hindi: 'राष्ट्रीय सतत कृषि मिशन',
    category: 'sustainability',
    benefit: 'Climate-smart agriculture support',
    description: 'Promotes sustainable agricultural practices, soil & water conservation, integrated nutrient management, and climate change adaptation.',
    eligibility: 'All farmers, priority to drought-prone and rain-fed areas.',
    documents: ['Aadhaar Card', 'Land Records', 'Farm details'],
    howToApply: 'Through District Agriculture Officer or State Agriculture Department.',
    link: 'https://nmsa.dac.gov.in',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    launchYear: 2014,
    color: '#0ea5e9',
    icon: '🌍'
  }
];

// GET /api/schemes
router.get('/', (req, res) => {
  const { category, search, limit } = req.query;
  let result = [...schemes];

  if (category && category !== 'all') {
    result = result.filter(s => s.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.fullName.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );
  }

  if (limit) result = result.slice(0, parseInt(limit));

  res.json({
    success: true,
    count: result.length,
    schemes: result
  });
});

// GET /api/schemes/:id
router.get('/:id', (req, res) => {
  const scheme = schemes.find(s => s.id === parseInt(req.params.id));
  if (!scheme) return res.status(404).json({ error: 'Scheme not found' });
  res.json({ success: true, scheme });
});

// GET /api/schemes/categories/list
router.get('/categories/list', (req, res) => {
  const categories = [...new Set(schemes.map(s => s.category))];
  res.json({ success: true, categories });
});

module.exports = router;
