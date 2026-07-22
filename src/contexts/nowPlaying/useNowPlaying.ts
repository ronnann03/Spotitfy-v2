import { useContext } from 'react';
import { nowPlayingContext } from './NowPlayingContext';

export default function useNowPlaying() {
  const context = useContext(nowPlayingContext)

  if (!context) throw new Error('nowPlayingContext é null. Certifique-se de que ele possui um valor.')
  return context
}
