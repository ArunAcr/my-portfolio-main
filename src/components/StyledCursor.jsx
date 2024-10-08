import { useCursor } from '@context/CustomCursorContext';
import React, { useEffect, useRef } from 'react'

const StyledCursor = () => {

  const mainCursor = useRef(null)
  const positionRef = useRef({
    mouseX: 0,
    mouseY: 0,
    destinationX: null,
    destinationY: null,
    distanceX: 0,
    distanceY: 0,
    key: -1
  })

  const { type } = useCursor();


  useEffect(() => {
    document.addEventListener('mousemove', (event) => {
      const { clientX, clientY } = event;

      mainCursor.current.animate({
        top: `${clientY}px`,
        left: `${clientX}px`,
      }, { duration: 1500, fill: 'forwards' });
    })

    return () => { }
  }, [])

  console.log(type, 'type');
  return (
    <div ref={mainCursor} className={`fixed border-2 w-14 h-14 border-solid border-dimwhite top-0 left-0 -translate-x-2/4 -translate-y-2/4 z-10 rounded-full pointer-events-none hidden sm:block`} />
  )
}

export default StyledCursor
