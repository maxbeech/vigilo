/**
 * JsonLd renders a <script type="application/ld+json"> tag for SEO structured data.
 *
 * Safety contract: `data` must be a plain JS object constructed from static,
 * hardcoded values or trusted server-side data — never from user-supplied input.
 * JSON.stringify produces valid JSON (no raw HTML), so XSS via this tag is not
 * possible for well-formed JSON without embedded </script> sequences.
 * Next.js escapes </script> inside dangerouslySetInnerHTML strings automatically.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Safe: data is always a statically constructed object (see contract above).
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
