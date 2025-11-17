import { Injectable } from '@angular/core';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private movies: Movie[] = [
    {
      id: 11,
      title: 'K-Pop Demon Hunters',
      genre: 'Comedia de Acción, Musical, Fantasía urbana, Animación',
      releaseDate: '20/06/2025',
      actors: ['Arden Cho (Rumi)', 'May Hong (Mira)','Ji-young Yoo (Zoey)'],
      synopsis: 'Cuando no están llenando estadios, las superestrellas del k‑pop Rumi, Mira y Zoey usan sus superpoderes secretos para proteger a sus fans de amenazas sobrenaturales.',
      review: 'Hace 400 años en Corea, los demonios se dedicaron a atacar a los humanos y robar sus almas para alimentar al Rey Demonio llamado Gwi-Ma, hasta la aparición de un trío de guerreras cuyo poder provenía del canto de sus voces. Ellas derrotaron a los demonios y los encerraron debajo de una barrera llamada Honmoon para exiliarlos fuera del mundo humano. Este legado fue heredado de generación en generación de cazadoras de demonios, quienes utilizaron sus voces para mantener el Honmoon, y crear la Honmoon dorada, que puede sellar eternamente a los demonios fuera del mundo humano. La actual generación de cazadoras, compuesta por Rumi, Mira y Zoey, conforman la famosa banda de K-pop Huntr/x, que lidera las listas de popularidad y ventas en Corea del Sur, Mira es la encargada de la coreografía de cada show, considerada como la "oveja negra", debido a su carácter rebelde en su familia desde que era una niña, Zoey es la rapera y compositora del grupo, criandose en Burbank, y Rumi es la vocalista principal del trío, descendiente de una generación anterior de cazadoras.',
      image: 'k_pop_demon_hunters.jpg',
      thumbnail: 'k_pop_demon_hunters.jpg',
      comments: []
    },
     {
      id: 12,
      title: 'Otro Viernes De Locos',
      genre: 'Comedia, Fantasia, Familiar',
      releaseDate: '22/07/2025',
      actors: ['Jamie Lee Curtis (Tess Coleman)', 'Lindsay Lohan (Anna Coleman)','Julia Butters (Harper Coleman)'],
      synopsis: 'Años después de que Tess y Anna atravesaran una crisis de identidad, Anna ahora tiene una hija y una futura hijastra. Mientras lidian con los innumerables desafíos que surgen cuando dos familias se fusionan, Tess y Anna descubren que la realidad puede ser un rayo.',
      review: 'Veintidós años después de la primera película, Anna Coleman, ahora adulta, trabaja como productora musical y es madre soltera por elección propia, criando a su hija adolescente Harper con la ayuda ocasional de su madre Tess. En la escuela, Harper se siente constantemente molesta por su nueva compañera de clase, la inmigrante británica Lily Reyes, debido a su personalidad snob. Cuando las dos causan un incidente en la clase de química, Anna es llamada a la oficina de la directora, conoce al padre de Lily, Eric, y se enamoran. Seis meses después, se comprometen, y las futuras hermanastras no están satisfechas con su situación. Harper también teme que su madre considere mudarlas a Londres, ya que Lily quiere regresar allí para asistir a una academia de moda en honor a su difunta madre.',
      image: 'otro_viernes_de_locos.jpg',
      thumbnail: 'otro_viernes_de_locos.jpg'
    },
         {
      id: 30,
      title: 'El Conjuro 4',
      genre: 'Terror, Sobrenatural',
      releaseDate: '05/09/2025',
      actors: ['Patrick Wilson (Ed Warren)', 'Vera Farmiga (Lorraine Warren)','Mia Tomlinson (Judy Warren)'],
      synopsis: 'En 1986, los investigadores paranormales, Ed y Lorraine Warren, salen de su retiro para investigar, junto con su hija adulta Judy y su compañero Tony, el caso Smurl, una entidad demoníaca más oscura.',
      review: 'En 1964, Ed y Lorraine Warren investigan un espejo antiguo en una tienda de curiosidades. Cuando Lorraine toca el espejo, éste se rompe. Ella se desploma, viendo una visión de una entidad y su hijo nonato, lo que obliga a Ed a llevarla al hospital mientras se acerca al momento del parto. La tensión aumenta a medida que la pareja instintivamente aleja a la entidad después de que Lorraine da a luz a su única hija, Judy, que nace muerta, recuperándose apenas del borde de la muerte.',
      image: 'el_conjuro_4.jpg',
      thumbnail: 'el_conjuro_4.jpg'
    },
         {
      id: 7,
      title: 'Los 4 Fantasticos: Primeros Pasos',
      genre: 'Accion, Ciencia Ficcion',
      releaseDate: '21/07/2025',
      actors: ['Pedro Pascal (Reed Richards/Mister Fantastic)', 'Vanessa Kirby (Sue Storm/Invisible Woman)','Ebon Moss-Bachrach (Ben Grimm/The Thing)','Joseph Quinn (Johnny Storm/Human Torch)'],
      synopsis: 'Con un estruendoso trasfondo en un mundo retrofuturista inspirado en los años 60, la Primera Familia de Marvel enfrenta su desafío más intimidante hasta ahora. Obligados a equilibrar sus roles como héroes con la fuerza de su vínculo familiar, deben defender la Tierra de un voraz dios espacial llamado Galactus y su enigmático heraldo, Silver Surfer.',
      review: 'En 1960, en la Tierra-828, los astronautas Reed Richards, Sue Storm, Ben Grimm y Johnny Storm se embarcaron en una misión espacial, durante la cual adquirieron habilidades sobrehumanas gracias a la exposición a rayos cósmicos. Al regresar a la Tierra, ellos formaron un equipo de superhéroes conocido como los Cuatro Fantásticos. Cuatro años después, el equipo se ha convertido en una celebridad y se les considera los protectores del mundo, participando en iniciativas filantrópicas y diplomáticas a través de Future Foundation. Durante una cena familiar, Reed y Sue les revelan a Ben y Johnny que están esperando un hijo.',
      image: 'los_4_fantasticos.jpg',
      thumbnail: 'los_4_fantasticos.jpg'
    },
         {
      id: 5,
      title: '¿Y Donde Esta El Policia? 2025',
      genre: 'Comedia, Accion',
      releaseDate: '31/07/2025',
      actors: ['Liam Neeson (Frank Drebin Jr)', 'Pamela Anderson (Beth Davenport)','Paul Walter Hauser (Ed Hocken Jr)','Danny Huston (Richard Cane)'],
      synopsis: 'Solo un hombre tiene las habilidades necesarias… ¡para liderar el Escuadrón de Policía y salvar el mundo!',
      review: 'Solo un hombre posee las habilidades necesarias... para liderar el Escuadrón de Policía y salvar el mundo. El teniente Frank Drebin Jr. (Liam Neeson) sigue los pasos de su padre en THE NAKED GUN',
      image: 'y_donde_esta_el_policia.jpg',
      thumbnail: 'y_donde_esta_el_policia.jpg'
    },
         {
      id: 3,
      title: 'Nadie 2',
      genre: 'Accion, Suspenso',
      releaseDate: '15/08/2025',
      actors: ['Bob Odenkirk (Hutch Mansell)', 'Connie Nielsen (Becca Mansell)','Christopher Lloyd (David Mansell)'],
      synopsis: 'Pese a disfrutar como siempre de la faceta más trepidante y física de su «trabajo», Hutch y su esposa Becca se sienten agotados y distanciados. Para intentar remediarlo, deciden llevarse a sus hijos de escapada al mismo lugar al que Hutch iba de vacaciones con su hermano Harry cuando eran pequeños.',
      review: 'Hutch Mansell tiene que aceptar encargos para El Barbero como asesino para saldar la deuda que debe tras destruir un obshchak ruso. Como resultado, su relación con su familia se ha distanciado, especialmente con su esposa, Becca. Agotado por su último encargo, Hutch le dice al Barbero que necesita un descanso para estar más cerca de su familia. El Barbero accede, aunque le advierte que los problemas lo persiguen: «Adondequiera que vayas, ahí estás». Planea un viaje familiar a Plummerville, donde hay un parque de atracciones, prometiéndole a Becca dejar su vida de don nadie durante las vacaciones',
      image: 'nadie_2.jpg',
      thumbnail: 'nadie_2.jpg'
    },
         {
      id: 20,
      title: 'Superman 2025',
      genre: 'Accion, Ciencia Ficcion',
      releaseDate: '11/07/2025',
      actors: ['David Corenswet (Superman)', 'Bradley Cooper (Jor-El)','Alan Tudyk (Gary(voz))'],
      synopsis: 'En sus primeros años, el joven reportero de Metrópolis y superhéroe se embarca en un viaje para reconciliar su herencia kryptoniana con su educación humana como Clark Kent.',
      review: 'Clark Kent / Superman impide que la nación de Boravia invada el país vecino de Jarhanpur y advierte a su presidente, Vasil Ghurkos, que cese las agresiones. Poco después, un metahumano conocido como el «Martillo de Boravia» lo vence en combate en Metrópolis. Herido, se retira a la Fortaleza de la Soledad en la Antártida con la ayuda de su perro Krypto.',
      image: 'superman.jpg',
      thumbnail: 'superman.jpg'
    },
         {
      id: 19,
      title: 'F1 La Pelicula',
      genre: 'Accion, Drama, Deportes',
      releaseDate: '25/06/2025',
      actors: ['Brad Pitt (Sonny Hayes)', 'Damson Idris (Joshua Pearce)','Javier Bardem (Ruben Cervantes)'],
      synopsis: 'El piloto legendario Sonny Hayes es convencido de salir de su retiro para liderar a un equipo de la Fórmula 1 en dificultades y ser mentor de un joven piloto talentoso, mientras se busca una última oportunidad de gloria.',
      review: 'El veterano piloto de carreras estadounidense y exprodigio de la Fórmula 1, Sonny Hayes (Brad Pitt), vive en su furgoneta en la ciudad de Nueva York, trabajando y equilibrando su vida como taxista junto a una vida nómada como corredor de alquiler. Aunque corrió en Fórmula 1 para Lotus Team en la década de 1990, las graves lesiones sufridas en un accidente en el Gran Premio de España de 1993 en Jerez acabaron con su carrera en la Fórmula 1, lo que lo ha dejado agobiado por no haber alcanzado su potencial. Con el tiempo, generó una adicción a las apuestas, perdió tres matrimonios y ahora rebota de una competición a otra.',
      image: 'f1_la_pelicula.jpg',
      thumbnail: 'f1_la_pelicula.jpg'
    },
         {
      id: 9,
      title: 'Mision: Imposible - Sentencia Final',
      genre: 'Accion, Espionaje, Aventura',
      releaseDate: '05/05/2025',
      actors: ['Tom Cruise (Ethan Hunt)', 'Hayley Atwell (Grace)','Ving Rhames (Luther Stickell)'],
      synopsis: 'La Entidad, la IA experimental que se ha convertido en el villano de la historia, sigue activa y cuenta con el apoyo del malvado Gabriel en el mundo de los cárnicos. Por suerte, Ethan y su equipo tienen la llave que les podría dar el control de la Entidad, algo que les obligará a arriesgarse para eliminar a esa IA que descansa en el fondo del mar.',
      review: 'Dos meses después de haberle quitado la llave de La Entidad a Gabriel en Austria, el agente Ethan Hunt, de la Fuerza de Misión imposible (FMI) escucha un mensaje clasificado de Erika Sloane, actual presidenta de los Estados Unidos. Gabriel y La Entidad siguen prófugos, ya que La Entidad ha corrompido el ciberespacio y manipulado la información para enfrentar a la humanidad. Incluso se ha inspirado una secta apocalíptica en torno a La Entidad. La única forma de detenerla es encontrar su código fuente original, escondido en un submarino ruso y protegido bajo la llave cruciforme que Hunt ha logrado ocultarle a Gabriel.',
      image: 'mision_imposible.jpg',
      thumbnail: 'mision_imposible.jpg'
    },
  ];

  getMovies(): Movie[] {
    return this.movies;
  }

  searchMovies(query: string): Movie[] {
    return this.movies.filter(m =>
      m.title.toLowerCase().includes(query.toLowerCase()) ||
      m.genre.toLowerCase().includes(query.toLowerCase())
    );
  }
}
