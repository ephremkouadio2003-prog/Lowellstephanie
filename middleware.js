/*  Fermeture du site côté serveur (Vercel Edge Middleware).
 *  Mêmes réglages qu'en haut de index.html : à partir de FERMETURE_LE (UTC), ou si SITE_FERME est true,
 *  toute adresse du site est renvoyée vers ferme.html, quel que soit l'appareil ou l'horloge du visiteur.
 *  Pour rouvrir : FERMETURE_LE = "" et SITE_FERME = false, ici et dans index.html, puis pousser sur GitHub. */
const FERMETURE_LE = "2026-12-07T23:59:00Z";
const SITE_FERME = false;

export const config = { matcher: ['/((?!ferme\\.html$).*)'] };

export default function middleware(request) {
  if (SITE_FERME || (FERMETURE_LE && Date.now() >= Date.parse(FERMETURE_LE))) {
    return Response.redirect(new URL('/ferme.html', request.url), 307);
  }
}
