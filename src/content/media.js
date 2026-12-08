// Vidéos de démonstration (H.264 720p, chargées au clic) et leurs posters WebP.
import supcontentVideo from "../assets/media/supcontent.mp4";
import supcontentPoster from "../assets/media/supcontent.webp";
import pepsVideo from "../assets/media/peps-gallery.mp4";
import pepsPoster from "../assets/media/peps-gallery.webp";
import hotelVideo from "../assets/media/hotel-le-morphee.mp4";
import hotelPoster from "../assets/media/hotel-le-morphee.webp";
// Démo d'un dashboard temps réel : capture live (pas de vidéo) — affichée en image fixe.
import cryptoShot from "../assets/media/crypto-platform.jpg";

export const projectMedia = {
  crypto: { image: cryptoShot },
  supcontent: { video: supcontentVideo, poster: supcontentPoster, duration: "2:41" },
  peps: { video: pepsVideo, poster: pepsPoster, duration: "1:32" },
  hotel: { video: hotelVideo, poster: hotelPoster, duration: "1:30" },
};
