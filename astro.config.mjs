import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
  site: 'https://docs.uix.store',
  base: '/konte',
  trailingSlash: 'always',
  // Old "Getting Started" pages merged into "Before You Install".
  redirects: {
    '/getting-started/overview/': '/konte/getting-started/',
    '/getting-started/installation/': '/konte/getting-started/install-theme/',
    '/getting-started/wordpress-information/': '/konte/getting-started/before-you-install/',
    '/getting-started/requirements/': '/konte/getting-started/before-you-install/',
    '/getting-started/file-included/': '/konte/getting-started/before-you-install/',
  },
  integrations: [
    starlight({
      title: 'Konte Docs',
      description: 'User documentation for the Konte WordPress theme by UIX Themes.',
      // Default share image for links posted on social media and chat apps.
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://docs.uix.store/konte/og-image.png' },
        },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://docs.uix.store/konte/og-image.png' },
        },
      ],
      customCss: ['./src/styles/custom.css'],
      lastUpdated: true,
      plugins: [starlightImageZoom()],
      social: [{ icon: 'information', label: 'Get Support', href: 'https://uix.ticksy.com/' }],
      sidebar: [
        section('Getting Started', 'getting-started'),
        section('Theme Options', 'theme-options'),
        section('Elementor', 'elementor'),
        section('WPBakery Page Builder', 'wpb-page-builder'),
        section('Header', 'header'),
        section('Sliders', 'slider'),
        section('Pages', 'page'),
        section('Shop', 'shop'),
        section('Portfolio', 'portfolio'),
        section('Footer', 'footer'),
        section('Translation', 'translate'),
        section('Customize Theme', 'customize'),
        section('Other', 'misc'),
        section('Updates', 'update'),
      ],
    }),
  ],
});
