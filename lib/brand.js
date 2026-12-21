// Product branding. One installation serves one company (the "tenant"): its name, logo, tagline and
// brand colour live in settings and are edited under Settings. What this file holds is the neutral
// default used before a company sets its own, and the product name shown in the browser tab, emails
// and PDFs. Set PRODUCT_NAME / BRAND_ACCENT in the environment to sell the platform under another name.
const HEX = /^#[0-9a-f]{6}$/i;
const PRODUCT = Object.freeze({
  name: String(process.env.PRODUCT_NAME || 'Shiftora').trim().slice(0, 60) || 'Shiftora',
  accent: HEX.test(process.env.BRAND_ACCENT || '') ? process.env.BRAND_ACCENT : '#0f766e',
});
/** the product's own mark (setup screen): PRODUCT_LOGO, else the Shiftora mark while the product is called Shiftora */
const PRODUCT_LOGO = /^\/img\/[\w.-]+\.(svg|png)$|^https:\/\/\S+$/.test(process.env.PRODUCT_LOGO || '') ? process.env.PRODUCT_LOGO
  : PRODUCT.name === 'Shiftora' ? '/img/shiftora-mark.svg' : '';

/** the name of the platform for this tenant: its own (white label) or the product's */
const productName = s => String((s && s.productName) || '').trim() || PRODUCT.name;
/** a valid brand colour, or the neutral default */
const accentOf = s => (s && HEX.test(s.accent || '') ? s.accent : PRODUCT.accent);
/** first letter of a name, for a letter logo */
const initial = name => String(name || '').trim().slice(0, 1).toUpperCase() || PRODUCT.name.slice(0, 1).toUpperCase();

/** Starter texts write the company as [Hotelname] / [hotel name]; fill in the real name when it is known. */
function fillHotel(value, name) {
  name = String(name || '').trim();
  if (!name) return value;
  const json = JSON.stringify(value).replace(/\[(Hotelname|hotel name)\]/g, () => JSON.stringify(name).slice(1, -1));
  return JSON.parse(json);
}

module.exports = { PRODUCT, PRODUCT_LOGO, HEX, productName, accentOf, initial, fillHotel };
