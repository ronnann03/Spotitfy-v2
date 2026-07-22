import { useState, useRef, useEffect, ReactNode } from "react";
import { nowPlayingContext, Track } from "./NowPlayingContext";
import asTheLightFadesImage from '@assets/images/footer/as_the_light_fades.webp'

/* Faixa que toca por padrão quando o app é aberto */
const defaultTrack: Track = {
  id: 'as-the-light-fades',
  title: 'as the light fades',
  author: 'a vow',
  image: asTheLightFadesImage,
  audioSrc: '/songs/as_the_light_fades.mp3'
}

/* Criando o Provider. Ele será utilizado no App.tsx para deixar todos os descendentes podendo usar o valor do Context.
Ele é quem realmente possui o elemento <audio>, para que o progresso e a duração mostrados sejam sempre os reais. */
export default function NowPlayingProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(new Audio(defaultTrack.audioSrc))

  const [currentTrack, setCurrentTrack] = useState<Track>(defaultTrack)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [currentTime, setCurrentTime] = useState<number>(0)
  const [duration, setDuration] = useState<number>(0)
  const [volume, setVolumeState] = useState<number>(0.5)
  const [repeatStage, setRepeatStage] = useState<0 | 1 | 2>(0)

  /* Ref usada só para o listener de 'ended' sempre ler o estágio de repeat mais atual, sem precisar recriar o listener */
  const repeatStageRef = useRef(repeatStage)
  repeatStageRef.current = repeatStage

  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  /* Sincroniza o progresso/duração exibidos com o que o elemento <audio> realmente está tocando */
  useEffect(() => {
    const audio = audioRef.current

    function handleTimeUpdate() { setCurrentTime(audio.currentTime) }
    function handleLoadedMetadata() { setDuration(audio.duration) }
    function handleEnded() {
      if (repeatStageRef.current === 0) {
        audio.currentTime = 0
        setCurrentTime(0)
        setIsPlaying(false)
      } else {
        audio.currentTime = 0
        audio.play()
      }
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  /* Título da aba do navegador reflete a música tocando no momento */
  useEffect(() => {
    document.title = isPlaying ? `rowa.fm - ${currentTrack.title} • ${currentTrack.author}` : 'rowa.fm'
  }, [isPlaying, currentTrack])

  /* Barra de espaço toca/pausa a música em qualquer lugar da página */
  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if (e.code !== 'Space') return
      /* Não deve tocar/pausar se o usuário estiver digitando em um input */
      if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return

      e.preventDefault()
      togglePlayPause()
    }

    document.addEventListener('keydown', handleKeydown)
    return () => document.removeEventListener('keydown', handleKeydown)
    /* eslint-disable-next-line */
  }, [isPlaying])

  function playTrack(track: Track) {
    const audio = audioRef.current

    /* Clicar na música que já está tocando funciona como o botão de play/pause */
    if (track.id === currentTrack.id) {
      togglePlayPause()
      return
    }

    if (track.audioSrc !== currentTrack.audioSrc) {
      audio.src = track.audioSrc
    }
    audio.currentTime = 0
    setCurrentTime(0)
    setCurrentTrack(track)
    audio.play()
    setIsPlaying(true)
  }

  function togglePlayPause() {
    const audio = audioRef.current
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
    }
  }

  function seek(time: number) {
    audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  function restart() {
    seek(0)
  }

  function setVolume(newVolume: number) {
    setVolumeState(newVolume)
  }

  function cycleRepeat() {
    setRepeatStage(prev => {
      if (prev === 0) return 1
      if (prev === 1) return 2
      return 0
    })
  }

  return (
    /* O Provider fornece o valor do Context para todos os componentes descendentes */
    <nowPlayingContext.Provider value={{
      currentTrack,
      isPlaying,
      currentTime,
      duration,
      volume,
      repeatStage,
      playTrack,
      togglePlayPause,
      seek,
      restart,
      setVolume,
      cycleRepeat
    }}>
      {children}
    </nowPlayingContext.Provider>
  )
}
