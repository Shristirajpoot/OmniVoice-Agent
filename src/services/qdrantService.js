// Qdrant Service — uses plain fetch (not SDK) to avoid base-path stripping
// Requests go through Vite proxy: /qdrant-api → cloud.qdrant.io:6333

import { QDRANT_CONFIG } from '../config/vapi.js';

// ─── Build request headers ────────────────────────────────────────────────────
const headers = () => ({
  'Content-Type': 'application/json',
  'api-key': QDRANT_CONFIG.apiKey,
});

// ─── Base URL (proxy path in dev, direct in prod) ─────────────────────────────
const base = () => `${QDRANT_CONFIG.url}/collections/${QDRANT_CONFIG.collectionName}`;

// ─── Mock Knowledge Base ──────────────────────────────────────────────────────
export const MOCK_KNOWLEDGE_BASE = [
  {
    id: 1, category: 'government', subcategory: 'disability',
    title: 'National Scholarship Portal for Disabled',
    content: 'The National Scholarship for Persons with Disabilities provides financial assistance of up to ₹30,000 per year for students with 40% or more disability. Apply at scholarships.gov.in. Required: disability certificate, income certificate, Aadhaar card.',
    tags: ['scholarship', 'disability', 'education', 'financial aid'], helpline: '1800-11-0031',
  },
  {
    id: 2, category: 'healthcare', subcategory: 'emergency',
    title: 'Emergency Medical Services',
    content: 'Call 108 for free ambulance across India, 24/7. Government hospital helpline: 104. AIIMS: 011-26588500. Ayushman Bharat covers up to ₹5 lakh per family per year for hospitalisation.',
    tags: ['emergency', 'ambulance', 'hospital', 'healthcare'], helpline: '108',
  },
  {
    id: 3, category: 'government', subcategory: 'financial',
    title: 'PM Jan Dhan Yojana - Financial Inclusion',
    content: 'PM Jan Dhan Yojana provides free bank accounts with no minimum balance, RuPay debit card with ₹2 lakh accident insurance and ₹30,000 life insurance. Visit any nationalised bank with Aadhaar card.',
    tags: ['banking', 'financial', 'government scheme', 'insurance'], helpline: '1800-11-0001',
  },
  {
    id: 4, category: 'education', subcategory: 'digital literacy',
    title: 'PM GRAMIN DIGITAL SAKSHARTA ABHIYAN',
    content: 'PMGDISHA gives free digital literacy training to rural households — computer, internet, digital payments. Register at pmgdisha.in or visit a Common Service Centre. Free for BPL families.',
    tags: ['digital literacy', 'training', 'rural', 'education'], helpline: '1800-3000-3468',
  },
  {
    id: 5, category: 'women', subcategory: 'safety',
    title: 'Women Safety & Helplines',
    content: 'Women helpline: 1091 (24/7 free). One Stop Centre: 181. National Commission for Women: 011-26942369. Domestic violence: 112. Immediate relief, shelter, and legal support available.',
    tags: ['women', 'safety', 'helpline', 'emergency'], helpline: '1091',
  },
  {
    id: 6, category: 'senior', subcategory: 'welfare',
    title: 'Senior Citizens Welfare Schemes',
    content: 'Senior Citizens helpline: 14567. Indira Gandhi Old Age Pension: ₹200–500/month for BPL seniors above 60. 50% discount on medicines at Jan Aushadhi centres. Priority at government hospitals.',
    tags: ['senior citizens', 'pension', 'welfare', 'healthcare'], helpline: '14567',
  },
  {
    id: 7, category: 'government', subcategory: 'disability',
    title: 'UDID Card - Unique Disability ID',
    content: 'Apply for UDID at swavlambancard.gov.in. Needs: government doctor certificate, Aadhaar, photo. Benefits: railway concession 50–75%, airline discount, free education, job reservation, income tax exemption ₹75,000.',
    tags: ['disability ID', 'UDID', 'benefits', 'concession'], helpline: '1800-11-0031',
  },
  {
    id: 8, category: 'healthcare', subcategory: 'mental health',
    title: 'Mental Health Support',
    content: 'NIMHANS helpline: 080-46110007. iCall counseling: 9152987821. Vandrevala Foundation (24/7): 1860-2662-345. Snehi suicide prevention: 044-24640050. All free and confidential.',
    tags: ['mental health', 'counseling', 'helpline', 'suicide prevention'], helpline: '9152987821',
  },
  {
    id: 9, category: 'government', subcategory: 'ration',
    title: 'PM Garib Kalyan Anna Yojana',
    content: 'Under PMGKAY, eligible families get 5 kg free food grain per person per month. Check eligibility at annavitran.nic.in using Aadhaar. Denied ration? Call 1967. Apply at local food department office.',
    tags: ['ration', 'food', 'free grain', 'BPL'], helpline: '1967',
  },
  {
    id: 10, category: 'employment', subcategory: 'rural',
    title: 'MGNREGA - Rural Employment Guarantee',
    content: 'MGNREGA guarantees 100 days wage employment per year. Wage: ₹220–350/day. Apply at Gram Panchayat with job card. Work not provided in 15 days? You get unemployment allowance.',
    tags: ['employment', 'rural', 'wage', 'government job'], helpline: '1800-345-2244',
  },
];

// ─── Simple deterministic vector (128-dim) ────────────────────────────────────
const textToVector = (text, dim = 128) => {
  const vec = new Array(dim).fill(0);
  for (let i = 0; i < text.length; i++) vec[i % dim] += text.charCodeAt(i) / 10000;
  const mag = Math.sqrt(vec.reduce((s, v) => s + v * v, 0)) || 1;
  return vec.map(v => v / mag);
};

// ─── Qdrant fetch helpers (plain fetch, proxy-aware) ──────────────────────────
const qdrantGet = async (path) => {
  const r = await fetch(`${QDRANT_CONFIG.url}${path}`, { headers: headers() });
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
  return r.json();
};

const qdrantPut = async (path, body) => {
  const r = await fetch(`${QDRANT_CONFIG.url}${path}`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
  return r.json();
};

const qdrantPost = async (path, body) => {
  const r = await fetch(`${QDRANT_CONFIG.url}${path}`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
  return r.json();
};

// ─── Init: create collection + seed ──────────────────────────────────────────
let qdrantReady = false;

export const initQdrant = async () => {
  if (qdrantReady) return true;
  try {
    // Check if collection exists
    let exists = false;
    try {
      await qdrantGet(`/collections/${QDRANT_CONFIG.collectionName}`);
      exists = true;
      console.log('✅ Qdrant collection exists');
    } catch {
      exists = false;
    }

    if (!exists) {
      console.log('📦 Creating Qdrant collection...');
      await qdrantPut(`/collections/${QDRANT_CONFIG.collectionName}`, {
        vectors: { size: 128, distance: 'Cosine' },
      });

      console.log('🌱 Seeding knowledge base...');
      const points = MOCK_KNOWLEDGE_BASE.map(item => ({
        id: item.id,
        vector: textToVector(`${item.title} ${item.content} ${item.tags.join(' ')}`),
        payload: { ...item },
      }));
      await qdrantPut(`/collections/${QDRANT_CONFIG.collectionName}/points`, {
        wait: true,
        points,
      });
      console.log(`✅ Seeded ${points.length} points into Qdrant`);
    }

    qdrantReady = true;
    return true;
  } catch (err) {
    console.warn('⚠️ Qdrant init failed (using local search):', err?.message || err);
    return false;
  }
};

// ─── Local similarity fallback ────────────────────────────────────────────────
const localSimilarity = (query, item) => {
  const words = query.toLowerCase().split(/\s+/);
  const corpus = `${item.title} ${item.content} ${item.tags.join(' ')}`.toLowerCase();
  const matches = words.filter(w => w.length > 2 && corpus.includes(w));
  return matches.length / Math.max(words.length, 1);
};

// ─── Search ───────────────────────────────────────────────────────────────────
export const searchKnowledge = async (query, limit = 5) => {
  // Try Qdrant vector search
  try {
    const result = await qdrantPost(
      `/collections/${QDRANT_CONFIG.collectionName}/points/search`,
      {
        vector: textToVector(query),
        limit,
        with_payload: true,
        score_threshold: 0.05,
      }
    );
    if (result?.result?.length > 0) {
      console.log(`🔍 Qdrant: ${result.result.length} results`);
      return result.result.map(r => ({ ...r.payload, score: r.score }));
    }
  } catch (err) {
    console.warn('Qdrant search fallback to local:', err?.message);
  }

  // Local fallback
  return MOCK_KNOWLEDGE_BASE
    .map(item => ({ ...item, score: localSimilarity(query, item) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .filter(item => item.score > 0);
};

export const getByCategory = (category) =>
  MOCK_KNOWLEDGE_BASE.filter(i => i.category === category);

export const checkQdrantConnection = async () => {
  try {
    const data = await qdrantGet(`/collections/${QDRANT_CONFIG.collectionName}`);
    return { connected: true, points: data?.result?.points_count ?? 0 };
  } catch {
    return { connected: false, points: 0 };
  }
};
