import { useState } from "react"
import useCurrentFilterOn from "../../../../contexts/currentFilterOn/useCurrentFilterOn"
import useItems from "../../../../contexts/items/useItems"
import { KeyItemsType, Item } from "../../../../contexts/items/ItemsContext"
import useShouldFilter from "../../../../contexts/searchInputValue/shouldFilter/useShouldFilter"
import useIsFullscreen from "../../../../contexts/fullscreen/useIsFullscreen"
import { Folder, Pin, ArrowRight } from "lucide-react"
import './../../../../input.css'

export default function CreateSidebarItem() {
  const {currentFilterOn} = useCurrentFilterOn()
  const {items} = useItems()
  const {shouldFilter} = useShouldFilter()
  
  const sectionDefaultClasses = 'flex flex-col justify-center gap-2 relative right-2 w-[16.7rem] overflow-x-hidden overflow-y-auto'
  const [sectionClasses, setSectionClasses] = useState<string>(sectionDefaultClasses)

  const [arrowColor, setArrowColor] = useState('#a6a6a6')

  /* Verificador para saber se o site está no fullscreen ou não.
    Isso será usado para modifiar o espaçamento de alguns elementos quando estiver na fullscreen */
  const {isFullscreen} = useIsFullscreen()

  return (
    /* Essa section vai receber o styling de input.css. Isso vai fazer com que a cor da barra lateral fique escura */
    <section 
      onMouseOver={ () => setSectionClasses(sectionDefaultClasses + ' section-is-hovering') }
      onMouseLeave={ () => setSectionClasses(sectionDefaultClasses) }
      /* Responsividade */
      className={currentFilterOn || shouldFilter ? sectionClasses : sectionClasses + 
        ` pt-36 sm:pt-72 md:pt-[17rem] 2md:pt-[18.5rem] 2.1md:pt-[13rem] lg:pt-[19rem] 1.2lg:pt-[21rem] ${isFullscreen ? '1.3lg:pt-[26rem]' : '1.3lg:pt-[17rem]'} 2lg:pt-[20rem] ${isFullscreen ? '2.1lg:pt-[24rem]' : '2.1lg:pt-[17rem]'} ${isFullscreen ? 'xl:pt-[7rem]' : 'xl:pt-[17rem]'} ${isFullscreen ? '1.1xl:pt-64' : '1.1xl:pt-[25rem]'} 1.2xl:pt-[20rem] 2xl:pt-52 ${isFullscreen ? '3xl:pt-[17rem]' : '3xl:pt-[25rem]'} ${isFullscreen ? '3.1xl:pt-36' : '3.1xl:pt-72'} 4xl:pt-[15rem] ${isFullscreen ? '4.1xl:pt-[11rem]' : '4.1xl:pt-[20rem]'} ${isFullscreen ? '4.2xl:pt-[6rem]' : '4.2xl:pt-[15rem]'} 7xl:pt-[7rem] 8xl:pt-0`}
    >
      { (Object.entries(items) as [KeyItemsType, Item][]).map(([item, itemDetails]) => {
        const isWorkFolder = item === 'workFolder'

        return (
          <button className={itemDetails.class} key={item}>
            <div className={`flex justify-center items-center ${!itemDetails.image ? 'size-11' : 'size-fit'} rounded-lg bg-[#282828]`}>
              {
                !itemDetails.image ? (
                  <Folder color="#a6a6a6" />
                ) : (
                  <img src={itemDetails.image} alt={`Imagen de ${itemDetails.type}.`} width={45} height={45} draggable='false' />
                )
              }
            </div>
            <div>
              {
                isWorkFolder ? (
                  <div
                    onPointerOver={ () => setArrowColor('#ffffff') }
                    onPointerLeave={ () => setArrowColor('#a6a6a6') }
                    className="relative"
                  >
                    <h1 className="w-[11.7rem] text-[#eeeeee] text-start truncate">Trabajo</h1>
                    <h2 className="flex gap-1 text-start text-[#ababab] text-sm truncate"><Pin color="#9E1FFF" size={18} />15 playlists</h2>
                    <div className="absolute bottom-3 left-40"><ArrowRight color={arrowColor} size={20} /></div>
                  </div>
                ) : (
                  <>
                    <h1 className="w-[11.7rem] text-[#eeeeee] text-start truncate">{itemDetails.title}</h1>
                    <h2 className="text-[#ababab] text-sm text-start truncate">{itemDetails.type} {itemDetails.author && ` • ${itemDetails.author}`}</h2>
                  </>
                )
              }
            </div>
          </button>
        )
      }) }
    </section>
  )
};