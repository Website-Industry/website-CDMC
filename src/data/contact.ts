// Contact du site CDMC.
// Numéro au format international, sans « + » ni espaces (ex. 33612345678).
export const WHATSAPP_NUMBER = 'XXXXXXXXXXX';

// Formulaire Notion masqué tant qu'aucune notification n'est branchée.
export const SHOW_CONTACT_FORM = false;

export function whatsappLink(moduleTitle?: string): string {
  const text = moduleTitle
    ? `Salut Marc ! Je suis intéressé·e par le module « ${moduleTitle} » du CDMC.`
    : 'Salut Marc ! Je suis intéressé·e par le CDMC.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
