import faqs from '../../../src/lib/page-faqs.json';

const copy: Readonly<Record<string, ReadonlyArray<readonly [string, string]> | undefined>> =
  faqs as unknown as Readonly<Record<string, ReadonlyArray<readonly [string, string]> | undefined>>;

export default function PageFaq({ route }: { route: string }) {
  const path = route.replace(/\/$/, '') || '/';
  const questions = Object.prototype.hasOwnProperty.call(copy, path) ? copy[path] : undefined;
  if (!questions?.length) return null;
  return (
    <section className="ao-page-faq" data-page-faq="true" aria-labelledby="ao-page-faq-title">
      <h2 id="ao-page-faq-title">Frequently asked questions</h2>
      <dl>{questions.map(([question, answer]) => (
        <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
      ))}</dl>
    </section>
  );
}
