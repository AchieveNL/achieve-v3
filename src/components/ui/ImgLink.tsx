/**
 * Makes a project image clickable: a transparent link laid over the image that opens the case page.
 * The parent needs position: relative. Put it after the images and before any gallery controls,
 * so buttons drawn later stay on top. It is skipped by keyboard and screen readers, since the
 * card already has a visible title link to the same page.
 */
export function ImgLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      tabIndex={-1}
      aria-hidden="true"
      title={label}
      className="img-link"
      style={{ position: "absolute", inset: "0", zIndex: 1, display: "block", cursor: "pointer" }}
    />
  );
}
