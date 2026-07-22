import { RecommendationType } from "../Main"
import useNowPlaying from "../../../contexts/nowPlaying/useNowPlaying"

type Props = {
  recommendations: Record<string, RecommendationType>
}

export default function CreateRecommendations( {recommendations}: Props) {
  const { currentTrack, playTrack } = useNowPlaying()

  return (
    <>
      { Object.entries(recommendations).map(([id, recommendationDetails]) => {
        const isActive = currentTrack.id === id

        return (
          <article
            onClick={ () => playTrack({
              id,
              title: recommendationDetails.title,
              author: recommendationDetails.desc,
              image: recommendationDetails.image,
              audioSrc: recommendationDetails.audioSrc
            }) }
            className="flex flex-col gap-1 h-60 p-2 rounded-2xl hover:bg-[#1e1e1e] transition cursor-pointer select-none"
            /* Para diferenciação */
            key={id}
          >
            <img src={recommendationDetails.image} className="size-[10rem] rounded-lg" alt="Imagen del elemento" draggable="false" />
            <h1 className={`w-36 text-wrap truncate hover:underline ${isActive ? 'text-[#9E1FFF]' : 'text-zinc-300'}`}>{recommendationDetails.title}</h1>
            <h2 className="w-32 max-h-24 text-sm text-zinc-400 text-wrap truncate hover:underline">{recommendationDetails.desc}</h2>
          </article>
        )
      }) }
    </>
  )
};
