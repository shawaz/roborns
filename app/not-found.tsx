import Link from "next/link";

export default function NotFound() {
  return (
    <article className="wrap" style={{ padding: "4rem 0" }}>
      <p className="eyebrow">404</p>
      <h1>This page is not on the site.</h1>
      <p className="lede" style={{ marginTop: "1rem" }}>
        The address may be left over from an older draft. The current pages are linked from the menu.
      </p>
      <p style={{ marginTop: "1.5rem" }}>
        <Link className="btn" href="/">
          Back to the homepage
        </Link>
      </p>
    </article>
  );
}
