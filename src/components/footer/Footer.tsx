import { useState } from "react"
import { normalColor, lightNormalColor } from "../utils/tailwindClasses"
import { Shuffle, SkipBack, SkipForward, Repeat, Repeat1,
  SquarePlay, MicVocal, ListMusic, Computer, VolumeX, Volume1, Volume2, Maximize, Minimize } from "lucide-react"
import useIsFullscreen from "../../contexts/fullscreen/useIsFullscreen"
import useNowPlaying from "../../contexts/nowPlaying/useNowPlaying"

/* Formata segundos (ex: 138) para o formato mm:ss (ex: 2:18) */
function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

export default function Footer() {
  /* Cores de botões */
  const [shuffleColor, setShuffleColor] = useState<string>(normalColor)
  const [isShuffleOn, setIsShuffleOn] = useState<boolean>(false)

  const [skipBackColor, setSkipBackColor] = useState<string>(normalColor)
  const [skipFowardColor, setSkipFowardColor] = useState<string>(normalColor)

  const [repeatColor, setRepeatColor] = useState<string>(normalColor)

  const [nowPlayingViewColor, setNowPlayingViewColor] = useState<string>(normalColor)
  const [queueColor, setQueueColor] = useState<string>(normalColor)
  const [deviceColor, setDeviceColor] = useState<string>(normalColor)

  const [volumeColor, setVolumeColor] = useState<string>(normalColor)

  const [maxMinColor, setMaxMinColor] = useState<string>(normalColor)

  /* Verificador se está na fullscreen ou não. Será usado para mudar o tamanho de alguns elementos quando o usuário fica na fullscreen */
  const {setIsFullscreen} = useIsFullscreen()

  /* Player de música real, compartilhado com o resto do app (Main, Recommendations, etc.) */
  const {
    currentTrack, isPlaying, currentTime, duration, volume, repeatStage,
    togglePlayPause, seek, restart, setVolume, cycleRepeat
  } = useNowPlaying()

  return (
    <footer className="flex grow-[10%] mb-18">

      {/* Parte inicial do footer, antes do player, contendo a música atual que está sendo tocada */}
      <div className="flex items-center gap-2 w-fit mt-4 ml-4">
        <img className="size-14 rounded-md select-none" src={currentTrack.image} alt="Imagen de la canción" />

        {/* Div dos textos da música atual (título e descrição do autor) */}
        <div className="flex flex-col justify-center gap-1 w-52 ml-2">
          <h1 className="w-fit text-white text-sm hover:underline hover:cursor-pointer select-none truncate">{currentTrack.title}</h1>
          <p className="w-fit text-zinc-400 text-xs hover:underline hover:cursor-pointer select-none truncate">{currentTrack.author}</p>
        </div>
      </div>

      {/* Parte central do footer, contendo o player e seus outros botões auxiliares */}
      <div className="flex flex-col gap-2 relative right-8 lg:left-10 top-5 w-screen">

        {/* Div dos botões auxiliares do player */}
        <div className="flex justify-center items-center gap-5">
          <button
            onPointerOver={ () => setShuffleColor(lightNormalColor) }
            onClick={ () => setIsShuffleOn(prev => !prev) }
            onPointerLeave={ () => setShuffleColor(normalColor) }
            className="hover:scale-105 active:scale-95 transition cursor-pointer"
            title={isShuffleOn ? "Desactivar el orden aleatorio" : "Activar el orden aleatorio"}
          >
            <Shuffle color={isShuffleOn ? '#9E1FFF' : shuffleColor} size={20} />
          </button>

          {/* Botão de retroceder, que reinicia a música e o player quando for pressionado */}
          <button
            onPointerOver={ () => setSkipBackColor(lightNormalColor) }
            onClick={ restart }
            onPointerLeave={ () => setSkipBackColor(normalColor) }
            className="hover:scale-105 active:scale-95 transition cursor-pointer"
            title="Retroceder"
          >
            <SkipBack color={skipBackColor} size={20} />
          </button>

          {/* Botão de play/pause */}
          <button
            onClick={ togglePlayPause }
            className="flex items-center p-2 rounded-4xl bg-white hover:scale-105 active:scale-95 active:bg-zinc-400 transition cursor-pointer"
            title={isPlaying ? "Pausar" : "Reproducir"}
            /* Ele não deve ser tabbable */
            tabIndex={-1}
          >
            {
            !isPlaying ?
              /* Ícone de play */
              <svg className="relative left-[0.15rem]" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" fill="#000000" height="1rem" width="1rem" version="1.1" viewBox="0 0 210 210" xmlSpace="preserve">
                <path d="M179.07,105L30.93,210V0L179.07,105z" />
              </svg>
            :
              /* Ícone de pause */
              <svg xmlns="http://www.w3.org/2000/svg" width="1rem" height="1rem" viewBox="0 0 16 16" fill="none">
                <path d="M7 1H2V15H7V1Z" fill="#000000"/>
                <path d="M14 1H9V15H14V1Z" fill="#000000"/>
              </svg>
            }
          </button>

          <button
            onPointerOver={ () => setSkipFowardColor(lightNormalColor) }
            onPointerLeave={ () => setSkipFowardColor(normalColor) }
            className="hover:scale-105 active:scale-95 transition cursor-pointer"
            title="Avanzar"
          >
            <SkipForward color={skipFowardColor} size={20} />
          </button>

          <button
            onPointerOver={ () => setRepeatColor(lightNormalColor) }
            /* repeatStage vai definir qual dos ícones/cores deverão ser exibidos no botão */
            onClick={ cycleRepeat }
            onPointerLeave={ () => setRepeatColor(normalColor) }
            className="hover:scale-105 active:scale-95 transition cursor-pointer"
            title={repeatStage === 0 ? 'Repetir' : repeatStage === 1 ? 'Repetir una canción' : 'No repetir'}
          >
            {/*
              0 é o botão desligado;
              1 é o botão ligado, porém repetindo tudo (cor verde);
              2 é o botão ligado, porém repetindo só uma faixa (muda o ícone, cor verde).
            */}
            { repeatStage !== 2
              ? <Repeat color={repeatStage === 0 ? repeatColor : '#9E1FFF'} size={20} />
              : <Repeat1 color="#9E1FFF" size={20} />
            }
          </button>
        </div>

        {/* Div do input central (player) */}
        <div className="flex justify-center items-center gap-2 text-zinc-300 text-xs">
          {/* Minutos/segundos da música */}
          <p className="select-none">{formatTime(currentTime)}</p>
          <input
            onChange={ (e) => seek(Number(e.target.value)) }
            min={0}
            max={duration || 0}
            step={1}
            value={currentTime}
            className="w-[30rem] 2md:w-[36rem] h-[0.3rem] accent-white hover:accent-[#9E1FFF] cursor-pointer"
            type="range"
            id="player"
          />
          <p className="select-none">{formatTime(duration)}</p>
        </div>
      </div>

      {/* Parte dos outros botões da direita, depois do player */}
      <div className="flex justify-end items-center gap-[0.80rem] mt-4 mr-4">
        <button
          onPointerOver={ () => setNowPlayingViewColor(lightNormalColor) }
          onPointerLeave={ () => setNowPlayingViewColor(normalColor) }
          className="hover:scale-105 active:scale-95 transition cursor-pointer z-1"
          title="Reproduciendo ahora"
        >
          <SquarePlay color={nowPlayingViewColor} size={20} />
        </button>

        <button
          className="hover:scale-105 active:scale-95 transition cursor-not-allowed z-1"
          title="Letra de la canción"
        >
          <MicVocal color={'#333333'} size={20} />
        </button>

        <button
          onPointerOver={ () => setQueueColor(lightNormalColor) }
          onPointerLeave={ () => setQueueColor(normalColor) }
          className="hover:scale-105 active:scale-95 transition cursor-pointer"
          title="Cola de reproducción"
        >
          <ListMusic color={queueColor} size={20} />
        </button>

        <button
          onPointerOver={ () => setDeviceColor(lightNormalColor) }
          onPointerLeave={ () => setDeviceColor(normalColor) }
          className="hidden lg:inline hover:scale-105 active:scale-95 transition cursor-pointer"
          title="Conectar a un dispositivo"
        >
          <Computer color={deviceColor} size={20} />
        </button>

        {/* Botão de volume */}
        <button
          onClick={ () => setVolume(volume > 0 ? 0 : 0.5) }
          onPointerOver={ () => setVolumeColor(lightNormalColor) }
          onPointerLeave={ () => setVolumeColor(normalColor) }
          className="hover:scale-105 active:scale-95 transition cursor-pointer"
          title={volume === 0 ? 'Con sonido' : 'Silenciar'}
        >
          {
            volume === 0 ? <VolumeX color={volumeColor} size={20} /> :
            volume < 0.45 ? <Volume1 color={volumeColor} size={20} /> :
            <Volume2 color={volumeColor} size={20} />
          }
        </button>

        {/* Input de volume */}
        <input
          onChange={ (e) => setVolume(Number(e.target.value)) }
          min={0}
          max={1}
          step={0.01}
          value={volume}
          className="w-24 h-[0.33rem] accent-white hover:accent-[#9E1FFF] cursor-pointer"
          type="range"
          id="volume"
        />

        <button
          onClick={ () => {
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen()
              setIsFullscreen(true)
            } else {
              document.exitFullscreen()
              setIsFullscreen(false)
            }
          } }
          onPointerOver={ () => setMaxMinColor(lightNormalColor) }
          onPointerLeave={ () => setMaxMinColor(normalColor) }
          className="hover:scale-105 active:scale-95 transition cursor-pointer"
          title={!document.fullscreenElement ? 'Entrar en pantalla completa' : 'Salir de pantalla completa'}
        >
          {
            !document.fullscreenElement ? <Maximize color={maxMinColor} size={20} /> : <Minimize color={maxMinColor} size={20} />
          }
        </button>
      </div>
    </footer>
  )
}
