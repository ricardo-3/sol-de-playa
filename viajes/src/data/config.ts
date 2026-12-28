// Datos de contacto autorizados por el usuario.
export const contact = {
  whatsapp: '5522988265506',
  instagram: '', // Pendiente de confirmar por la agencia.
  tiktok: '', // Pendiente de confirmar por la agencia.
  comparePix: 'https://comparapix.com.ar/calculadora',
};
export const whatsappUrl = (message: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export const asset = (name: string) => url('assets/' + name);
export const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query + ', Armação dos Búzios, Rio de Janeiro, Brasil')}`;
