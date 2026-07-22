import { MainItemType } from "../Main"
import useNowPlaying from "../../../contexts/nowPlaying/useNowPlaying"

type Props = {
  items: Record<string, MainItemType>
}

export default function CreateMainItems( {items}: Props) {
  const { currentTrack, playTrack } = useNowPlaying()

  return (
    <>
      { Object.entries(items).map(([id, itemDetails]) => {
        const isActive = currentTrack.id === id

        return (
          <button
            onClick={ () => playTrack({
              id,
              title: itemDetails.title,
              author: itemDetails.author,
              image: itemDetails.image,
              audioSrc: itemDetails.audioSrc
            }) }
            className={`flex items-center gap-2 h-20 p-2 rounded-lg bg-[#292929] hover:bg-[#1e1e1e] transition cursor-pointer text-left select-none ${isActive ? 'outline outline-1 outline-[#9E1FFF]' : ''}`}
            /* Para diferenciação */
            key={id}
          >
            <img src={itemDetails.image} className="w-16 rounded-lg" alt={`Imagen de ${itemDetails.title}.`} draggable='false' />
            <h1 className={`w-full truncate ${isActive ? 'text-[#9E1FFF]' : ''}`}>{itemDetails.title}</h1>
          </button>
        )
      }) }
    </>
  )
};
