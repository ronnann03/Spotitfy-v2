import { ArtistType } from "../Main"
import useNowPlaying from "../../../contexts/nowPlaying/useNowPlaying"

type Props = {
  artists: Record<string, ArtistType>
}

export default function CreateArtists( {artists}: Props) {
  const { currentTrack, playTrack } = useNowPlaying()

  return (
    <>
      { Object.entries(artists).map(([id, artistDetails]) => {
        const isActive = currentTrack.id === id

        return (
          <article
            onClick={ () => playTrack({
              id,
              title: artistDetails.title,
              author: 'Artista',
              image: artistDetails.image,
              audioSrc: artistDetails.audioSrc
            }) }
            className="flex flex-col gap-1 h-fit p-2 rounded-2xl hover:bg-[#1e1e1e] transition cursor-pointer select-none"
            /* Para diferenciação */
            key={id}
          >
            <img src={artistDetails.image} className="size-[10rem] rounded-3xl" alt="Foto del artista" draggable="false" />
            <h1 className={`w-36 hover:underline truncate ${isActive ? 'text-[#9E1FFF]' : 'text-zinc-300'}`}>{artistDetails.title}</h1>
            <h2 className="w-32 max-h-24 text-sm text-zinc-400 truncate hover:underline">Artista</h2>
          </article>
        )
      })}
    </>
  )
};
