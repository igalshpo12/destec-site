import type { MetadataRoute } from 'next';

// Icons are the DES header logo (public/des_logo.png) padded into a white square —
// see src/app/icon.png, apple-icon.png and favicon.ico. The logo file is 193×109,
// so 192 px is the largest size that does not upscale it.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DES — שירותי ציוד רפואי ודנטלי',
    short_name: 'DES',
    lang: 'he',
    dir: 'rtl',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#1a2b4a',
    icons: [{ src: '/icon.png', sizes: '192x192', type: 'image/png' }],
  };
}
