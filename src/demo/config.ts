import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'escape-room-lamplight',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@cartographersroom.example',
  referencePrefix: 'CR',
  sampleNotes: [
    'Five of us, all adults. It’s my brother’s fortieth and he thinks we’re going for soup.',
    'There will be four of us. Two of us have never done one of these.',
    'We opened the lock on your website.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Morag Drummond', email: 'morag.drummond@example.com', phone: '0131 496 0112' },
    { name: 'Callum Reid', email: 'callum.reid@example.com', phone: '07700 900128' },
    { name: 'Aisha Rahman', email: 'aisha.rahman@example.com', phone: '07700 900133' },
    { name: 'Tomasz Zielinski', email: 'tomasz.zielinski@example.com', phone: '07700 900156' },
    { name: 'Fiona Mackay', email: 'fiona.mackay@example.com', phone: '0131 496 0171' },
    { name: 'Ewan Buchanan', email: 'ewan.buchanan@example.com', phone: '07700 900104' },
    { name: 'Grace Okafor', email: 'grace.okafor@example.com', phone: '07700 900189' },
    { name: 'Priya Nair', email: 'priya.nair@example.com', phone: '07700 900162' },
    { name: 'Hamish Lowe', email: 'hamish.lowe@example.com', phone: '0131 496 0117' },
    { name: 'Sofia Marchetti', email: 'sofia.marchetti@example.com', phone: '07700 900195' },
  ],
};
