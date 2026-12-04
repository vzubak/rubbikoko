/**
 * Business details — the ONE place to edit contact info.
 * Source: the Facebook page "olive wood, olive holz, edel holz" (scraped into fbcontent/).
 * Anything left as `null` is hidden on the site.
 */
export const business = {
  name: 'Stolar Koko',
  owner: 'Ivo Rubbi',
  tagline: 'olive wood · olive holz · edel holz',
  city: 'Rovinj',
  region: 'Istra, Hrvatska',

  /** From the posts: "molim pišite u Messenger ili na WhatsApp, 00385911568242" */
  whatsapp: '385911568242' as string | null,
  phone: '+385 91 156 8242' as string | null,
  email: null as string | null,
  /** From the Facebook page info */
  address: 'Cesta za Rovinjsko selo 21, 52210 Rovinj' as string | null,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cesta+za+Rovinjsko+selo+21%2C+Rovinj%2C+Croatia' as string | null,

  facebook: 'https://www.facebook.com/people/olive-woodolive-holzedel-holz/61566299652696/',
  instagram: null as string | null,
};

export const whatsappLink = (text: string) =>
  business.whatsapp
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`
    : null;

/** Primary contact link: WhatsApp if set, otherwise the Facebook page. */
export const primaryContact = (text: string) => whatsappLink(text) ?? business.facebook;
