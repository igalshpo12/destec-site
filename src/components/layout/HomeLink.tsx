import type { AnchorHTMLAttributes } from 'react';

/**
 * Link to the home page. Deliberately a plain <a>, not next/link: `/` is answered by
 * src/proxy.ts with a redirect to the visitor's side (/dental or /medical), and that answer
 * depends on a cookie. A client-side <Link> navigation would reuse a cached or prefetched copy
 * of the chooser instead of asking the server again.
 */
export default function HomeLink({ hash = '', children, ...rest }: { hash?: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href={`/${hash}`} {...rest}>
      {children}
    </a>
  );
}
