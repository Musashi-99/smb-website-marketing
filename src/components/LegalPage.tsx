import { PageHero } from './blocks';

export function LegalPage({ title, sections }: { title: string; sections: string[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} summary="This page is awaiting approved legal content. It is not a policy and creates no agreement." actions={false} />
      <section className="sec sec-tight">
        <div className="wrap narrow">
          <p className="notice">
            <strong>Not approved for publication.</strong> The sections below are an outline for the business owner and their legal adviser.
          </p>
          {sections.map((s, i) => (
            <div className="legal" key={s}>
              <h2 className="h4">{i + 1}. {s}</h2>
              <p>Approved text required.</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
