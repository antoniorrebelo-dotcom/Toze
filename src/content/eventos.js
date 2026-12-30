// ============================================================
//  EVENTOS — edite os textos, datas e locais à vontade.
//  "when" e "where" são opcionais (deixe "" para esconder).
//  "fotos" (opcional): lista de fotos para a galeria do evento.
//  "videos" (opcional): vídeos para a galeria, como nos anos de Carnaval.
// ============================================================
import CocolotoLogo from "../assets/Logo_cocoloto.webp";
import ComedyCartaz from "../assets/evento-comedy-session.jpg";
import ComedyVideo1 from "../assets/comedy-video-1.mp4";
import ComedyVideo1Capa from "../assets/comedy-video-1-capa.jpg";
import BikeFoto1 from "../assets/biketour-1.jpg";
import BikeFoto2 from "../assets/biketour-2.jpg";
import BikeFoto3 from "../assets/biketour-3.jpg";
import BikeFoto4 from "../assets/biketour-4.jpg";
import BikeFoto5 from "../assets/biketour-5.jpg";
import BikeFoto6 from "../assets/biketour-6.jpg";
import BikeFoto7 from "../assets/biketour-7.jpg";
import BikeFoto8 from "../assets/biketour-8.jpg";
import BikeFoto9 from "../assets/biketour-9.jpg";
import BikeFoto10 from "../assets/biketour-10.jpg";
import BikeFoto11 from "../assets/biketour-11.jpg";
import BikeFoto12 from "../assets/biketour-12.jpg";
import BikeFoto13 from "../assets/biketour-13.jpg";
import Coco26Foto1 from "../assets/cocoloto-2026-1.jpg";
import Coco26Foto2 from "../assets/cocoloto-2026-2.jpg";
import Coco26Foto3 from "../assets/cocoloto-2026-3.jpg";
import Coco26Foto4 from "../assets/cocoloto-2026-4.jpg";
import Coco26Foto5 from "../assets/cocoloto-2026-5.jpg";
import Coco26Foto6 from "../assets/cocoloto-2026-6.jpg";
import Coco26Foto7 from "../assets/cocoloto-2026-7.jpg";
import Coco26Foto8 from "../assets/cocoloto-2026-8.jpg";
import Coco26Foto9 from "../assets/cocoloto-2026-9.jpg";
import Coco26Foto10 from "../assets/cocoloto-2026-10.jpg";
import ComedyFoto1 from "../assets/comedy-1.jpg";
import ComedyFoto2 from "../assets/comedy-2.jpg";
import ComedyFoto3 from "../assets/comedy-3.jpg";
import ComedyFoto4 from "../assets/comedy-4.jpg";
import ComedyFoto5 from "../assets/comedy-5.jpg";
import ComedyFoto6 from "../assets/comedy-6.jpg";
import ComedyFoto7 from "../assets/comedy-7.jpg";
import ComedyFoto8 from "../assets/comedy-8.jpg";
import ComedyFoto9 from "../assets/comedy-9.jpg";
import CocolotoVideo2017 from "../assets/cocoloto-video-2017.mp4";
import CocolotoVideo2017Capa from "../assets/cocoloto-video-2017-capa.jpg";
import RallyPlaca from "../assets/evento-rally-carrinhos.webp";
import SunsetLogo from "../assets/evento-sunset.webp";
import BikeTourLogo from "../assets/evento-biketour.webp";
import RallyFoto1 from "../assets/rally-carrinhos-1.jpg";
import RallyFoto2 from "../assets/rally-carrinhos-2.jpg";
import RallyCartaz from "../assets/rally-carrinhos-cartaz.jpg";
import RallyFoto3 from "../assets/rally-carrinhos-3.jpg";
import RallyFoto4 from "../assets/rally-carrinhos-4.jpg";
import RallyFoto5 from "../assets/rally-carrinhos-5.jpg";
import RallyVideo1 from "../assets/rally-video-1.mp4";
import RallyVideo1Capa from "../assets/rally-video-1-capa.jpg";
import RallyVideo2 from "../assets/rally-video-2.mp4";
import RallyVideo2Capa from "../assets/rally-video-2-capa.jpg";
import RallyVideo3 from "../assets/rally-video-3.mp4";
import RallyVideo3Capa from "../assets/rally-video-3-capa.jpg";
import RallyVideo4 from "../assets/rally-video-4.mp4";
import RallyVideo4Capa from "../assets/rally-video-4-capa.jpg";

export const EVENTOS = [
  {
    id: "comedy",
    name: "Os Viscondes Comedy Session",
    resumo: "Noite de stand-up com humoristas convidados. Já vai em 3 edições.",
    icon: "🎤",
    image: ComedyCartaz,
    imageW: 830,
    imageH: 560,
    imageAlt: "Os Viscondes Comedy Session",
    text:
      "Uma noite de stand-up e boa disposição organizada pelos Viscondes, com " +
      "humoristas convidados e plateia cheia. Já teve três edições: 2024, 2025 e 2026.",
    when: "",
    where: "Associação Cultural de Salreu",
    color: "#5b2a75",
    videos: [
      { src: ComedyVideo1, capa: ComedyVideo1Capa, alt: "Vídeo da Comedy Session" },
    ],
    fotos: [
      { src: ComedyFoto1, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto2, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto3, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto4, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto5, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto6, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto7, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto8, alt: "Os Viscondes Comedy Session" },
      { src: ComedyFoto9, alt: "Os Viscondes Comedy Session" },
    ],
  },
  {
    id: "cocoloto",
    name: "Cocoloto",
    resumo: "A vaca decide quem ganha. Todos os anos pelo São Martinho.",
    icon: "🐄",
    image: CocolotoLogo,
    imageW: 673,
    imageH: 549,
    text:
      "O sorteio mais imprevisível de Salreu! Compra-se um número, a vaca entra no " +
      "campo dividido em quadrados e o primeiro quadrado onde ela fizer cocó dita " +
      "o vencedor. Em 2026 realizou-se a 13.ª edição.",
    when: "Todos os anos, nas festas de São Martinho",
    where: "Salreu",
    color: "#0a8a3c",
    link: { to: "/cocoloto", label: "Tudo sobre o Cocoloto" },
    videos: [
      { src: CocolotoVideo2017, capa: CocolotoVideo2017Capa, alt: "Vídeo do 6.º Cocoloto, em 2017" },
    ],
    fotos: [
      { src: Coco26Foto1, alt: "Cocoloto 2026" },
      { src: Coco26Foto2, alt: "Cocoloto 2026" },
      { src: Coco26Foto3, alt: "Cocoloto 2026" },
      { src: Coco26Foto4, alt: "Cocoloto 2026" },
      { src: Coco26Foto5, alt: "Cocoloto 2026" },
      { src: Coco26Foto6, alt: "Cocoloto 2026" },
      { src: Coco26Foto7, alt: "Cocoloto 2026" },
      { src: Coco26Foto8, alt: "Cocoloto 2026" },
      { src: Coco26Foto9, alt: "Cocoloto 2026" },
      { src: Coco26Foto10, alt: "Cocoloto 2026" },
    ],
  },
  {
    id: "biketour",
    name: "BikeTour dos Viscondes",
    resumo: "Salreu de bicicleta, tasca a tasca.",
    icon: "🚴",
    image: BikeTourLogo,
    imageW: 632,
    imageH: 640,
    imageAlt: "Logótipo do BikeTour dos Viscondes: o Visconde de bicicleta, de caneca de cerveja na mão, ao lado de um barril",
    text:
      "Passeio de bicicleta aberto a todos, em ritmo de convívio, por Salreu, " +
      "de tasca em tasca. Pedala-se pouco e brinda-se muito.",
    when: "",
    where: "",
    color: "#ef7d00",
    fotos: [
      { src: BikeFoto1, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto2, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto3, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto4, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto5, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto6, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto7, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto8, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto9, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto10, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto11, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto12, alt: "BikeTour dos Viscondes" },
      { src: BikeFoto13, alt: "BikeTour dos Viscondes" },
    ],
  },
  {
    id: "rally-carrinhos",
    name: "Rally de Carrinhos de Mão",
    resumo: "1.ª edição em 2026, na Festa Náutica de Salreu.",
    icon: "🛒",
    image: RallyPlaca,
    imageW: 900,
    imageH: 476,
    imageAlt: "Placa do 1.º Rally de Carrinhos de Mão",
    text:
      "A corrida de carrinhos de mão teve a 1.ª edição em 2026, coorganizada por Os Viscondes " +
      "e pela Junta de Freguesia de Salreu, por ocasião da Festa Náutica de Salreu. Os " +
      "participantes foram muitos, o público mais ainda, e não faltaram as gargalhadas.",
    when: "28 de junho de 2026, às 15h",
    where: "Festa Náutica de Salreu",
    fotos: [
      { src: RallyCartaz, alt: "Rally de Carrinhos de Mão" },
      { src: RallyFoto1, alt: "Rally de Carrinhos de Mão" },
      { src: RallyFoto2, alt: "Rally de Carrinhos de Mão" },
      { src: RallyFoto3, alt: "Rally de Carrinhos de Mão" },
      { src: RallyFoto4, alt: "Rally de Carrinhos de Mão" },
      { src: RallyFoto5, alt: "Rally de Carrinhos de Mão" },
    ],
    videos: [
      { src: RallyVideo1, capa: RallyVideo1Capa, alt: "Vídeo do Rally de Carrinhos de Mão" },
      { src: RallyVideo2, capa: RallyVideo2Capa, alt: "Vídeo do Rally de Carrinhos de Mão" },
      { src: RallyVideo3, capa: RallyVideo3Capa, alt: "Vídeo do Rally de Carrinhos de Mão" },
      { src: RallyVideo4, capa: RallyVideo4Capa, alt: "Vídeo do Rally de Carrinhos de Mão" },
    ],
    color: "#5b2a75",
  },
  {
    id: "sunset",
    name: "Sunset",
    resumo: "Música e pôr do sol.",
    icon: "🌅",
    image: SunsetLogo,
    imageW: 567,
    imageH: 700,
    imagePequena: true,
    imageAlt: "Logótipo da Sunset \u201cA Turbinar\u201d: o Visconde e a foca a fazer de DJ",
    text:
      "Fim de tarde com música, bebidas frescas e o pôr do sol. A festa de verão " +
      "dos Viscondes.",
    when: "",
    where: "",
    color: "#e2231a",
  },
];
