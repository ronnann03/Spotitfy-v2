import wakaWaka from '@assets/images/covers/waka_waka.jpg'
import gustavoCerati from '@assets/images/artists/gustavo_cerati.jpg'
import adios from '@assets/images/covers/adios.jpg'
import clairDeLune from '@assets/images/covers/clair_de_lune.jpg'
import clocks from '@assets/images/covers/clocks.jpg'
import havana from '@assets/images/covers/havana.jpg'
import instantCrush from '@assets/images/covers/instant_crush.jpg'
import oneDance from '@assets/images/covers/one_dance.jpg'
import redbone from '@assets/images/covers/redbone.jpg'
import roxanne from '@assets/images/covers/roxanne.jpg'
import sweetChildOMine from '@assets/images/covers/sweet_child_o_mine.jpg'
import takeFive from '@assets/images/covers/take_five.jpg'
import titanium from '@assets/images/covers/titanium.jpg'
import uprising from '@assets/images/covers/uprising.jpg'

export type Cancion = {
  id: number
  titulo: string
  artista: string
  album: string
  genero: string
  duracion: string
  anio: number
  imagen: string
  /* Foto do artista, usada nos cards de "Artista" no lugar da capa da canção. Opcional: se não existir, cai de volta para a imagen normal. */
  imagenArtista?: string
  /* Áudio real da canção. Se não existir, cai de volta para o SHARED_AUDIO_SRC (ver audio.ts) */
  audioSrc?: string
}

export const canciones: Cancion[] = [
  { id: 1, titulo: "Bohemian Rhapsody", artista: "Queen", album: "A Night at the Opera", genero: "Rock", duracion: "5:55", anio: 1975, imagen: "https://picsum.photos/seed/1/300/300" },
  { id: 2, titulo: "Blinding Lights", artista: "The Weeknd", album: "After Hours", genero: "Synth-pop", duracion: "3:20", anio: 2020, imagen: "https://picsum.photos/seed/2/300/300" },
  { id: 3, titulo: "Bad Guy", artista: "Billie Eilish", album: "When We All Fall Asleep, Where Do We Go?", genero: "Pop alternativo", duracion: "3:14", anio: 2019, imagen: "https://picsum.photos/seed/3/300/300" },
  { id: 4, titulo: "La Bilirrubina", artista: "Juan Luis Guerra", album: "Bachata Rosa", genero: "Bachata", duracion: "4:23", anio: 1990, imagen: "https://picsum.photos/seed/4/300/300" },
  { id: 5, titulo: "Ojos Así", artista: "Shakira", album: "¿Dónde Están los Ladrones?", genero: "Pop latino", duracion: "5:00", anio: 1998, imagen: "https://picsum.photos/seed/5/300/300" },
  { id: 6, titulo: "Get Lucky", artista: "Daft Punk", album: "Random Access Memories", genero: "Disco/Funk", duracion: "6:07", anio: 2013, imagen: "https://picsum.photos/seed/6/300/300" },
  { id: 7, titulo: "Lose Yourself", artista: "Eminem", album: "8 Mile", genero: "Hip-hop", duracion: "5:26", anio: 2002, imagen: "https://picsum.photos/seed/7/300/300" },
  { id: 8, titulo: "No Diggity", artista: "Blackstreet", album: "Another Level", genero: "R&B", duracion: "4:14", anio: 1996, imagen: "https://picsum.photos/seed/8/300/300" },
  { id: 9, titulo: "Clocks", artista: "Coldplay", album: "A Rush of Blood to the Head", genero: "Rock alternativo", duracion: "5:07", anio: 2002, imagen: clocks, audioSrc: '/songs/clocks.mp3' },
  { id: 10, titulo: "Take Five", artista: "Dave Brubeck Quartet", album: "Time Out", genero: "Jazz", duracion: "5:24", anio: 1959, imagen: takeFive, audioSrc: '/songs/take_five.mp3' },
  { id: 11, titulo: "One Dance", artista: "Drake", album: "Views", genero: "Afrobeat/Pop", duracion: "2:54", anio: 2016, imagen: oneDance, audioSrc: '/songs/one_dance.mp3' },
  { id: 12, titulo: "Waka Waka (Esto es África)", artista: "Shakira", album: "Sale el Sol", genero: "Pop latino", duracion: "3:31", anio: 2010, imagen: wakaWaka, audioSrc: '/songs/waka_waka.mp3' },
  { id: 13, titulo: "Redbone", artista: "Childish Gambino", album: "Awaken, My Love!", genero: "Funk/Soul", duracion: "5:27", anio: 2016, imagen: redbone, audioSrc: '/songs/redbone.mp3' },
  { id: 14, titulo: "Sweet Child O' Mine", artista: "Guns N' Roses", album: "Appetite for Destruction", genero: "Hard Rock", duracion: "5:56", anio: 1987, imagen: sweetChildOMine, audioSrc: '/songs/sweet_child_o_mine.mp3' },
  { id: 15, titulo: "Havana", artista: "Camila Cabello", album: "Camila", genero: "Pop latino", duracion: "3:37", anio: 2017, imagen: havana, audioSrc: '/songs/havana.mp3' },
  { id: 16, titulo: "Uprising", artista: "Muse", album: "The Resistance", genero: "Rock alternativo", duracion: "5:03", anio: 2009, imagen: uprising, audioSrc: '/songs/uprising.mp3' },
  { id: 17, titulo: "Instant Crush", artista: "Daft Punk ft. Julian Casablancas", album: "Random Access Memories", genero: "Electro pop", duracion: "5:37", anio: 2013, imagen: instantCrush, audioSrc: '/songs/instant_crush.mp3' },
  { id: 18, titulo: "Roxanne", artista: "The Police", album: "Outlandos d'Amour", genero: "Reggae rock", duracion: "3:12", anio: 1978, imagen: roxanne, audioSrc: '/songs/roxanne.mp3' },
  { id: 19, titulo: "Titanium", artista: "David Guetta ft. Sia", album: "Nothing but the Beat", genero: "EDM", duracion: "4:05", anio: 2011, imagen: titanium, audioSrc: '/songs/titanium.mp3' },
  { id: 20, titulo: "Clair de Lune", artista: "Claude Debussy", album: "Suite Bergamasque", genero: "Clásica", duracion: "4:35", anio: 1905, imagen: clairDeLune, audioSrc: '/songs/clair_de_lune.mp3' },
  { id: 21, titulo: "Adiós", artista: "Gustavo Cerati", album: "Ahí Vamos", genero: "Rock alternativo", duracion: "4:06", anio: 2006, imagen: adios, imagenArtista: gustavoCerati, audioSrc: '/songs/adios.mp3' },
]
