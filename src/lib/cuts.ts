import degrade from "@/assets/cut-degrade.jpg";
import social from "@/assets/cut-social.jpg";
import navalhado from "@/assets/cut-navalhado.jpg";
import barba from "@/assets/cut-barba.jpg";
import moderno from "@/assets/cut-moderno.jpg";
import premium from "@/assets/cut-premium.jpg";

export type Cut = {
  id: string;
  name: string;
  tagline: string;
  image: string;
};

export const CUTS: Cut[] = [
  { id: "degrade", name: "Degradê", tagline: "Transição perfeita, presença marcante", image: degrade },
  { id: "social", name: "Social", tagline: "Clássico, limpo e atemporal", image: social },
  { id: "navalhado", name: "Navalhado", tagline: "Linhas precisas no fio da navalha", image: navalhado },
  { id: "barba", name: "Barba", tagline: "Desenho, hidratação e finalização premium", image: barba },
  { id: "moderno", name: "Corte Moderno", tagline: "Textura, volume e atitude", image: moderno },
  { id: "premium", name: "Corte Premium", tagline: "Experiência completa, do shampoo ao toque final", image: premium },
];