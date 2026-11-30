import type { PageMeta } from "../content/types";

/** Page title + intro, and the browser tab title and description for the page. */
export default function PageHeader({
  meta,
  heading,
  intro,
}: {
  meta: PageMeta;
  heading: string;
  intro?: string;
}) {
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <header className="container pt-5 pb-3">
        <h1 className="display-5">{heading}</h1>
        {intro && <p className="lead col-lg-8 mb-0">{intro}</p>}
      </header>
    </>
  );
}
