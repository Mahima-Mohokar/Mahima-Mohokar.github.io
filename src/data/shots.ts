// Real App Store screenshots, loaded automatically from src/assets/shots/<app>/.
// To add or change screens, drop .png / .jpg / .webp files into the app's folder.
// Files show in name order, so prefix them 1-, 2-, 3- ...
// The part after the number becomes the caption: "5-route.webp" → "Route".

export type AppKey = 'eightydays' | 'verivaxx' | 'shoppin'
export type Shot = { src: string; caption: string; alt: string }

const files = import.meta.glob('../assets/shots/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const appNames: Record<AppKey, string> = { eightydays: 'EightyDays', verivaxx: 'VeriVaxx', shoppin: 'Shoppin' }

// Nicer captions for some file names.
const captionFix: Record<string, string> = {
  'ai trip plan': 'AI trip plan',
  nfc: 'NFC emergency info',
  bag: 'Bag & checkout',
}

export function shotsFor(app: AppKey): Shot[] {
  return Object.keys(files)
    .filter((path) => path.includes(`/shots/${app}/`))
    .sort()
    .map((path) => {
      const stem = path.split('/').pop()!.replace(/\.\w+$/, '').replace(/^\d+-/, '').replace(/-/g, ' ')
      const caption = captionFix[stem] ?? stem.charAt(0).toUpperCase() + stem.slice(1)
      return { src: files[path], caption, alt: `${appNames[app]} App Store screen: ${caption}` }
    })
}
