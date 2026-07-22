import { createContext } from 'react';

export type Track = {
  id: string
  title: string
  author: string
  image: string
  audioSrc: string
}

type NowPlayingContextType = {
  currentTrack: Track
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  repeatStage: 0 | 1 | 2
  playTrack: (track: Track) => void
  togglePlayPause: () => void
  seek: (time: number) => void
  restart: () => void
  setVolume: (volume: number) => void
  cycleRepeat: () => void
}

/* Criando o Context. Ele começa com null, porque o objeto da ref será atribuído à ele no futuro */
export const nowPlayingContext = createContext<NowPlayingContextType | null>(null)
