import { useState, ReactNode } from "react";
import { itemsContext, KeyItemsType, Item } from "./ItemsContext";
import { defaultItemClass } from "../../components/utils/tailwindClasses";
import { canciones } from "../../data/canciones";

/* Monta os itens da biblioteca a partir do catálogo de canções: um item por artista único
e um item por álbum único, na ordem em que aparecem no catálogo */
function buildItemsFromCanciones(): Record<KeyItemsType, Item> {
  const items: Record<KeyItemsType, Item> = {
    workFolder: {
      /* Type sendo Folder será substituído para '15 playlists' no futuro.
      Só defino como Folder inicialmente para ser mais fácil de visualizar. */
      type: 'Folder',
      title: 'Trabajo',
      author: '',
      class: defaultItemClass
    }
  }

  const seenArtists = new Set<string>()
  const seenAlbums = new Set<string>()

  canciones.forEach(cancion => {
    if (!seenArtists.has(cancion.artista)) {
      seenArtists.add(cancion.artista)
      items[`artista-${cancion.artista}`] = {
        type: 'Artista',
        title: cancion.artista,
        author: '',
        image: cancion.imagenArtista ?? cancion.imagen,
        class: defaultItemClass
      }
    }

    if (!seenAlbums.has(cancion.album)) {
      seenAlbums.add(cancion.album)
      items[`album-${cancion.album}`] = {
        type: 'Álbum',
        title: cancion.album,
        author: cancion.artista,
        image: cancion.imagen,
        class: defaultItemClass
      }
    }
  })

  return items
}

/* Criando o Provider. Ele será utilizado no App.tsx para deixar todos os descendentes podendo usar o valor do Context */
export default function ItemsProvider({ children }: { children: ReactNode }) {
  /* Referência que será compartilhada */
  const [items, setItems] = useState<Record<KeyItemsType, Item>>(buildItemsFromCanciones)

  return (
    /* O Provider fornece o valor do Context para todos os componentes descendentes */
    <itemsContext.Provider value={{ items, setItems }}>
      {children}
    </itemsContext.Provider>
  )
}