import { readFileSync } from 'node:fs';
const destinations = JSON.parse(readFileSync(new URL('../src/lib/site-network.json', import.meta.url), 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css = `.ao-network{display:block;max-width:1200px;margin:24px auto 0;padding:20px 0;border-top:1px solid currentColor;font:inherit;font-size:14px;line-height:1.6}.ao-network p{margin:0 0 8px;font-weight:600}.ao-network ul,.ao-related ul{display:flex;flex-wrap:wrap;gap:4px 24px;list-style:none;padding:0;margin:0}.ao-network a,.ao-related a{display:inline-flex;align-items:center;min-height:44px;color:inherit;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}.ao-network a:focus-visible,.ao-related a:focus-visible{outline:2px solid currentColor;outline-offset:4px}.ao-related{max-width:1200px;margin:24px auto;padding:20px clamp(16px,4vw,32px);font:inherit;font-size:14px;line-height:1.6}.ao-related h2{font:inherit;font-weight:600;margin:0 0 8px}@media print{.ao-network,.ao-related{display:none}}`;
const home = 'https://www.axiomordo.com';
const contexts = {
  signal: [['How Signal assesses a website',home+'/company/methodology'],['Authority and evidence policy',home+'/company/authority-policy'],['Data handling',home+'/trust/data-handling']],
  da: [['Local PDF tools',home+'/ao-pdf/'],['Data handling by product',home+'/trust/data-handling']],
  evidence: [['ARDS specification','https://ards.axiomordo.com/specification'],['Gate Zero recorded example','https://gate-zero.tech/verification.html'],['Meriden resources','https://www.meridencompliance.com/resources/']],
  ai: [['Meriden maritime AI guidance','https://www.meridencompliance.com/insights/maritime-ai'],['ARDS governance','https://ards.axiomordo.com/governance']],
};
export function completePublicNavigation(html, outputPath) {
  const path = outputPath.replaceAll('\\','/');
  if(path === 'index.html' || path.startsWith('ao-pdf/') || /(?:sample-report|^samples\/|gallery|checkout|workspace|login|auth\/|receipt|download)/i.test(path)) return html;
  if(!/<body\b/i.test(html) || !/<\/footer\s*>/i.test(html)) return html;
  const es = path.startsWith('signal/es/');
  const kind = path.startsWith('signal/') ? 'signal' : path === 'da-trial-unavailable.html' ? 'da' : /(?:evidence-provenance|authority-policy|methodology|case-studies)\.html$/.test(path) ? 'evidence' : /ai-governance\.html$/.test(path) ? 'ai' : null;
  if (!html.includes('data-site-network="true"')) {
    const links = destinations.filter(item => item.id !== (kind === 'signal' ? 'signal' : kind === 'da' ? 'da' : 'axiomordo'));
    const labels = {'da':'Document Assurance — galería de diseños','gate-zero':'Gate Zero — consultas'};
    const nav = `<nav class="ao-network" data-site-network="true" aria-label="AxiomOrdo network"><p>${es?'Parte de AxiomOrdo':'Part of AxiomOrdo'}</p><ul>${links.map(item=>`<li><a href="${escape(item.href)}">${escape(es ? labels[item.id] || item.label : item.label)}</a></li>`).join('')}</ul></nav>`;
    html = html.replace(/<\/footer\s*>/i,nav+'</footer>');
  }
  if(kind && !html.includes('data-related-resources="true"')) {
    const labels = es ? ['Cómo evalúa Signal un sitio web','Política de fuentes y evidencias','Tratamiento de datos'] : null;
    const section = `<section class="ao-related" data-related-resources="true" aria-label="${es?'Recursos relacionados':'Related resources'}"><h2>${es?'Recursos relacionados':'Related resources'}</h2><ul>${contexts[kind].map(([label,href],i)=>`<li><a href="${escape(href)}">${escape(labels?.[i] || label)}</a></li>`).join('')}</ul></section>`;
    html = html.replace(/<footer\b/i,section+'<footer');
  }
  if(!html.includes('data-site-network-style')) html = html.replace(/<\/head>/i,`<style data-site-network-style>${css}</style></head>`);
  return html;
}
