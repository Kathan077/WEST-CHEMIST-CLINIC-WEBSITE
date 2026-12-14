/**
 * Shared UK MHRA / ASA / GPhC Prescription-Only Medicine (POM) advertising compliance helper.
 * Prevents direct-to-public promotion of POM brand/generic names across public APIs and CMS writes.
 */

const BLOCKED_POM_SLUGS = new Set([
  'wegovy',
  'mounjaro',
  'wegovy-pills',
  'ozempic',
  'saxenda',
]);

const LEGACY_POM_BLOG_SLUGS = new Set([
  'science-of-medical-weight-loss-wegovy',
]);

const PROHIBITED_POM_PATTERNS = [
  { label: 'Wegovy', regex: /\bwegovy\b/i },
  { label: 'Mounjaro', regex: /\bmounjaro\b/i },
  { label: 'Ozempic', regex: /\bozempic\b/i },
  { label: 'Saxenda', regex: /\bsaxenda\b/i },
  { label: 'Tirzepatide', regex: /\btirzepatide\b/i },
  { label: 'Semaglutide', regex: /\bsemaglutide\b/i },
  { label: 'Liraglutide', regex: /\bliraglutide\b/i },
  { label: 'GLP-1 treatment/injection', regex: /\bglp-1\b/i },
  { label: 'Viagra / Sildenafil', regex: /\b(viagra|sildenafil)\b/i },
  { label: 'Cialis / Tadalafil', regex: /\b(cialis|tadalafil)\b/i },
  { label: 'Botox / Botulinum', regex: /\b(botox|botulinum)\b/i },
  { label: 'Finasteride', regex: /\bfinasteride\b/i },
  { label: 'Norethisterone', regex: /\bnorethisterone\b/i },
  { label: 'Malarone / Atovaquone / Proguanil', regex: /\b(malarone|atovaquone|proguanil|lariam)\b/i },
  { label: 'Doxycycline', regex: /\bdoxycycline\b/i },
  { label: 'Injection pen photograph asset', regex: /(wegovy_pen|mounjaro_pen)/i },
  { label: 'Guaranteed weight loss claim', regex: /\bguaranteed\s+weight\s+loss\b/i },
  { label: 'Buy weight loss injections claim', regex: /\b(buy|order)\s+(weight\s+loss\s+injections?|your\s+medication)\b/i },
];

function collectStrings(value, out = []) {
  if (typeof value === 'string') {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === 'object') {
    for (const val of Object.values(value)) collectStrings(val, out);
  }
  return out;
}

/**
 * Detect prohibited POM promotional terms inside a CMS payload.
 * Ignores internal FAQ/disclaimer wording that explicitly states POMs are not advertised.
 */
function detectPomComplianceIssues(payload) {
  const strings = collectStrings(payload);
  const flagged = new Set();

  for (const str of strings) {
    // Allow internal URLs pointing to /weight-loss or safe query strings
    for (const rule of PROHIBITED_POM_PATTERNS) {
      if (rule.regex.test(str)) {
        flagged.add(rule.label);
      }
    }
  }
  return Array.from(flagged);
}

/**
 * True when a Service document is a standalone branded POM weight-loss entry.
 */
function isLegacyPomService(service) {
  if (!service) return false;
  const slug = String(service.slug || '').toLowerCase().trim();
  const title = String(service.title || '').toLowerCase().trim();
  return (
    BLOCKED_POM_SLUGS.has(slug) ||
    /\b(wegovy|mounjaro|ozempic|saxenda|tirzepatide|semaglutide|liraglutide)\b/i.test(title) ||
    /\b(wegovy|mounjaro|ozempic|saxenda)\b/i.test(slug)
  );
}

/**
 * Clean legacy typos and non-compliant POM phrasing on Service documents returned to clients.
 */
function sanitizeServiceText(text) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/PHARMACYly/gi, 'clinically')
    .replace(/\bNHS PHARMACY\b/g, 'NHS Clinical')
    .replace(/\bPHARMACY Care\b/g, 'Clinical Care')
    .replace(/\bPHARMACY examination\b/gi, 'clinical examination')
    .replace(/\bPHARMACY assessment\b/gi, 'clinical assessment')
    .replace(/\bPHARMACY treatment\b/gi, 'clinical care')
    .replace(/\bPHARMACY Consultation\b/g, 'Clinical Consultation')
    .replace(/\bPHARMACY Supervision\b/gi, 'clinical supervision')
    .replace(/\bPHARMACY Practitioners\b/gi, 'clinical practitioners')
    .replace(/\bPHARMACY Specialists\b/gi, 'clinical specialists')
    .replace(/and same-day prescription medication \(Norethisterone\)/gi, 'to assess clinical suitability and discuss period delay options')
    .replace(/and prescription antimalarial tablets \(such as Atovaquone\/Proguanil or Doxycycline\)/gi, 'to assess destination malaria risk and discuss clinically appropriate preventative options')
    .replace(/Atovaquone\/Proguanil \(Malarone\) prescribing/gi, 'Individual destination malaria risk assessment')
    .replace(/Doxycycline and Lariam options/gi, 'Preventative malaria consultation and advice')
    .replace(/Prescription Antibiotic Creams or Oral Therapy/gi, 'Clinically appropriate treatment options (if criteria met)')
    .replace(/Topical or oral prescription antibiotics/gi, 'Clinically appropriate treatment options (if eligible)')
    .replace(/Prescription antibiotics where indicated/gi, 'Clinically appropriate treatment if criteria met')
    .replace(/Antibiotics dispensed if criteria met/gi, 'Clinically appropriate NHS treatment if criteria met')
    .replace(/Prescription antivirals within key window/gi, 'Timely clinical assessment and appropriate care if eligible')
    .replace(/Direct antibiotic prescribing if positive/gi, 'Clinical scoring and appropriate treatment if criteria met')
    .replace(/Immediate antibiotic dispensing if suitable/gi, 'Confidential assessment and appropriate care if eligible')
    .replace(/Targeted Prescription Antibiotics \(if appropriate\)/gi, 'Clinically appropriate treatment (if eligible)')
    .replace(/NHS Treatment or Antibiotics \(if indicated\)/gi, 'NHS Pharmacy First care (if clinically indicated)')
    .replace(/NHS Antibiotics or Topical Treatments/gi, 'NHS Pharmacy First assessment and appropriate care')
    .replace(/Prompt Antiviral Prescribing/gi, 'Prompt clinical assessment and care (if eligible)')
    .replace(/Prescription Steroid Sprays or Antibiotics/gi, 'Symptom relief advice and appropriate care (if eligible)')
    .replace(/NHS Treatment\/Antibiotics \(if indicated\)/gi, 'NHS Pharmacy First treatment (if clinically indicated)')
    .replace(/Antibiotic treatments if clinically indicated/gi, 'Clinically appropriate treatment options if indicated')
    .replace(/and prescription antibiotics or creams/gi, 'with clinically appropriate treatment options if criteria are met')
    .replace(/with rapid prescription antibiotics/gi, 'with clinically appropriate treatment advice if criteria are met')
    .replace(/and prescription antiviral medication/gi, 'and clinically appropriate treatment options within the assessment window')
    .replace(/providing prescription sprays or antibiotics/gi, 'with symptom relief advice and clinically appropriate treatment options')
    .replace(/with immediate prescription antibiotics dispensed/gi, 'and clinically appropriate treatment options if criteria are met')
    .replace(/and prescription antibiotic treatment/gi, 'and clinically appropriate treatment options if criteria are met');
}

function sanitizeServiceForPublic(service) {
  if (!service) return service;
  const obj = typeof service.toObject === 'function' ? service.toObject() : { ...service };
  obj.title = sanitizeServiceText(obj.title);
  obj.cat = sanitizeServiceText(obj.cat);
  obj.desc = sanitizeServiceText(obj.desc);
  if (typeof obj.img === 'string' && /(wegovy_pen|mounjaro_pen)/i.test(obj.img)) {
    obj.img = 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80';
  }
  if (Array.isArray(obj.features)) {
    obj.features = obj.features.map(sanitizeServiceText);
  }
  return obj;
}

module.exports = {
  BLOCKED_POM_SLUGS,
  LEGACY_POM_BLOG_SLUGS,
  detectPomComplianceIssues,
  isLegacyPomService,
  sanitizeServiceText,
  sanitizeServiceForPublic,
};

