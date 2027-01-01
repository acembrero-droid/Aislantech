// Guía de montaje. Las ilustraciones son archivos sueltos en images/montaje/ (se generan con herramientas/ilustraciones.cjs y se pueden cambiar por otras).
import { CARTELA, PIEZA, CINTAS } from './flecha.js';
import { APOYO } from './apoyos.js';

const num = v => String(v).replace('.', ',');
export const PASOS = [
  ['paso-1', 'Apoya el cajón sobre las jambas', `Comprueba que las jambas están limpias, a nivel y a la misma altura. Coloca el cajón con los apoyos de madera de sus extremos sobre ellas, con la pared interior hacia la vivienda, y nivélalo. Si lleva cartelas, deja entre 20 y 50 mm hasta el forjado.`],
  ['paso-2', 'Fija las cintas al forjado', `El cajón trae una cinta metálica cada ${CINTAS.paso} mm en la T interior y otra en la exterior. Fíjalas todas al forjado, tensas: son las que evitan que el cajón baje.`],
  ['paso-3', 'Calza las escuadras y rellena de espuma', `Calza el extremo de cada escuadra de OSB contra el forjado con un taco rígido. Rellena de espuma de poliuretano rígida todo el hueco entre el cajón y el forjado, sin zonas vacías. Deja libre el sitio de cada cartela.`],
  ['paso-4', 'Fija la cartela al forjado', `Sube la cartela por los colisos hasta que quede pegada al forjado. Ponla con dos anclajes M10, separados ${CARTELA.sep} mm y empotrados ${CARTELA.m10.hef} mm, en hormigón macizo de 150 mm o más. Después aprieta los tornillos que la unen a las escuadras.`],
  ['paso-5', 'Ajusta la pieza de plástico y atornilla la carpintería', `Con la carpintería colocada bajo el cajón, afloja los dos M8 de la pieza de plástico y bájala hasta que apoye entera en el marco. Regula ${PIEZA.regula} mm. Aprieta los M8 y atorníllala al marco con sus dos tornillos.`],
  ['paso-6', 'Tapa la cartela y pon la placa de yeso', `Pega el taco en T de EPS grafitado: su cabeza de ${num(CARTELA.tapa)} mm debe cubrir todo el acero y el OSB, a ras de la pared. Encima va la placa de yeso, pegada en toda la superficie del cajón si la has contado en el cálculo.`],
  ['paso-7', 'Aplica el revoco exterior con malla', `Reviste la cara de la calle con el revoco y su malla de refuerzo, también sobre el encuentro del cajón con el muro y el forjado. Fija y tensa antes las cintas exteriores, porque quedan tapadas.`],
  ['paso-8', 'Monta la persiana y la tapa de registro', `Coloca la persiana y sus guías en el lado elegido, dentro o fuera. Atornilla la tapa de registro a los salientes de ${APOYO.saliente} mm de los apoyos de madera.`],
];
export const guiaMontaje = () => `<ol class="pasos-guia">${PASOS.map(([img, t, d], i) => `<li><img src="images/montaje/${img}.webp" width="900" height="640" loading="lazy" alt="Ilustración 3D del paso ${i + 1}: ${t.toLowerCase()}"><h4><span>${i + 1}</span>${t}</h4><p>${d}</p></li>`).join('')}</ol>
  <p class="note">Los pasos 4 y 5 solo hacen falta si tu cajón lleva cartelas; en el 3 y el 6, omite lo que se refiere a ellas. El número de cartelas y de cintas está en «Comportamiento mecánico». La cartela y su pieza de plástico están calculadas, pero no ensayadas: un técnico debe confirmar las fijaciones antes de ejecutar la obra.</p>`;
