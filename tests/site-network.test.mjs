import test from 'node:test';
import assert from 'node:assert/strict';
import { completePublicNavigation } from '../scripts/site-network.mjs';
const page='<!doctype html><html><head></head><body><main>Content</main><footer><a href="/legal/privacy">Privacy</a></footer></body></html>';
test('public Signal pages get canonical reciprocal links and relevant resources once',()=>{
 const result=completePublicNavigation(page,'signal/index.html');
 assert.match(result,/https:\/\/www\.meridencompliance\.com\//);
 assert.match(result,/https:\/\/ards\.axiomordo\.com\//);
 assert.match(result,/href="https:\/\/www\.axiomordo\.com\/da\/">Document Assurance — design gallery<\/a>/);
 assert.doesNotMatch(result,/Document Assurance — unavailable/i);
 assert.match(result,/company\/methodology/);
 assert.match(result,/href="\/legal\/privacy"/);
 assert.equal(completePublicNavigation(result,'signal/index.html'),result);
 assert.equal((result.match(/data-site-network="true"/g)||[]).length,1);
 assert.doesNotMatch(result,/target="_blank"/);
});
test('private journeys, documents and hydrated roots are not modified',()=>{
 for(const path of ['index.html','ao-pdf/index.html','signal/sample-report.html','samples/example.html','da-workspace-status.html','da/login/index.html','checkout/index.html'])assert.equal(completePublicNavigation(page,path),page,path);
});
test('Spanish Signal and DA status get accurate headings and destinations',()=>{
 const es = completePublicNavigation(page,'signal/es/index.html');
 assert.match(es,/Recursos relacionados/);
 assert.match(es,/Document Assurance — galería de diseños/);
 const result=completePublicNavigation(page,'da-trial-unavailable.html');
 assert.match(result,/Local PDF tools/);
 assert.doesNotMatch(result,/href="https:\/\/www\.axiomordo\.com\/da\/?"/);
});

test('footer navigation stays visible when legacy mobile CSS hides generic nav',()=>{
 const result=completePublicNavigation(page,'architecture-v2/routes/company/methodology.html');
 assert.match(result,/\.ao-network\{display:block;/);
 assert.match(result,/data-related-resources="true"/);
});
