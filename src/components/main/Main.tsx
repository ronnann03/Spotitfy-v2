import { useState } from 'react'

/* Componentes React */
import CreateMainItems from './utils/CreateMainItems'
import CreateRecommendations from './utils/CreateRecommendations'
import CreateArtists from './utils/CreateArtists'
import { canciones } from '../../data/canciones'
import { SHARED_AUDIO_SRC } from '../utils/audio'


/* Itens (as 8 primeiras canções do catálogo, como "más escuchadas") */
export type MainItemType = {
  image: string
  title: string
  author: string
  audioSrc: string
}
const items: Record<string, MainItemType> = Object.fromEntries(
  canciones.slice(0, 8).map(cancion => [
    `cancion-${cancion.id}`,
    { image: cancion.imagen, title: cancion.titulo, author: cancion.artista, audioSrc: cancion.audioSrc ?? SHARED_AUDIO_SRC }
  ])
)

/* Recomendações (o restante do catálogo) */
export type RecommendationType = {
  image: string
  title: string
  desc: string
  audioSrc: string
}
const recommendations: Record<string, RecommendationType> = Object.fromEntries(
  canciones.slice(8).map(cancion => [
    `cancion-${cancion.id}`,
    { image: cancion.imagen, title: cancion.titulo, desc: `${cancion.artista} • ${cancion.genero}`, audioSrc: cancion.audioSrc ?? SHARED_AUDIO_SRC }
  ])
)

/* Artistas favoritos (únicos, na ordem em que aparecem no catálogo) */
export type ArtistType = {
  image: string
  title: string
  audioSrc: string
}
const artists: Record<string, ArtistType> = Object.fromEntries(
  canciones
    .filter((cancion, index) => canciones.findIndex(c => c.artista === cancion.artista) === index)
    .map(cancion => [
      `artista-${cancion.artista}`,
      { image: cancion.imagenArtista ?? cancion.imagen, title: cancion.artista, audioSrc: cancion.audioSrc ?? SHARED_AUDIO_SRC }
    ])
)

/* Pegando a hora atual para mostrar a saudação para o usuário */
const data = new Date()
const hours = data.getHours()


export default function Main() {
  const mainDefaultClasses = 'flex-[97%] mr-2 p-6 rounded-lg bg-[#121212] overflow-x-hidden overflow-y-auto'
  const [mainClasses, setMainClasses] = useState<string>(mainDefaultClasses)
  
  const recommendationsDefaultClasses = 'flex gap-4 w-full mt-4 pb-2 overflow-x-auto overflow-y-hidden'
  const [recommendationsClasses, setRecommendationsClasses] = useState<string>(recommendationsDefaultClasses)

  const artistsDefaultClasses = 'flex gap-10 w-full overflow-x-auto overflow-y-hidden'
  const [artistsClasses, setArtistsClasses] = useState<string>(artistsDefaultClasses)

  return (
    /* O main vai receber o styling de input.css. Isso vai fazer com que a cor da barra lateral fique escura */
    <main 
      onPointerOver={ () => setMainClasses(mainDefaultClasses + ' main-is-hovering')}
      onPointerLeave={ () => setMainClasses(mainDefaultClasses) }
      className={mainClasses}
    >

      {/* Parte dos itens, mostrando as canções mais tocadas */}
      <h1 className='mb-3 text-xl font-bold text-zinc-300'>Canciones más escuchadas</h1>
      <section className="grid grid-cols-4 grid-rows-2 gap-3 flex-wrap w-full text-md text-zinc-300 font-bold">
        <CreateMainItems items={items} />
      </section>

      {/* Parte das recomendações de músicas */}
      <section className='mt-10'>
        <h1 className='text-2xl font-bold text-zinc-300'>
          {hours >= 0 && hours < 4 ? '¡Buena madrugada, usuario!' : hours < 12 ? '¡Buenos días, usuario!' : hours >= 12 && hours < 18 ? '¡Buenas tardes, usuario!' : '¡Buenas noches, usuario!'}
        </h1>

        <div 
          onPointerOver={ () => setRecommendationsClasses(recommendationsDefaultClasses + ' recommendations-is-hovering') }
          onPointerLeave={ () => setRecommendationsClasses(recommendationsDefaultClasses) }
          className={recommendationsClasses}
        >
          <CreateRecommendations recommendations={recommendations} />
        </div>
      </section>

      {/* Parte dos artistas favoritos */}
      <section className='mt-8'>
        <h1 className='text-2xl text-zinc-300 font-bold'>Tus artistas favoritos</h1>

        <div 
          onPointerOver={ () => setArtistsClasses(artistsDefaultClasses + ' artists-is-hovering') }
          onPointerLeave={ () => setArtistsClasses(artistsDefaultClasses) }
          className={artistsClasses}>
          <CreateArtists artists={artists} />
        </div>
      </section>
    </main>
  )
};
