/**
 * Client-side UK MHRA / ASA / GPhC Prescription-Only Medicine (POM) advertising checker
 * for Admin CMS forms before publishing content to public-facing endpoints.
 */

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
  { label: 'Injection pen image asset', regex: /(wegovy_pen|mounjaro_pen)/i },
  { label: 'Guaranteed weight loss claim', regex: /\bguaranteed\s+weight\s+loss\b/i },
  { label: 'Buy/Order medication claim', regex: /\b(buy|order)\s+(weight\s+loss\s+injections?|your\s+medication)\b/i },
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

export function detectPomComplianceIssues(payload) {
  const strings = collectStrings(payload);
  const flagged = new Set();

  for (const str of strings) {
    for (const rule of PROHIBITED_POM_PATTERNS) {
      if (rule.regex.test(str)) {
        flagged.add(rule.label);
      }
    }
  }
  return Array.from(flagged);
}

