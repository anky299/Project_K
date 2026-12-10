import React, { useState } from 'react'
import Meet from './Meet'
import DayStory from './DayStory'
import StudioDoor from './StudioDoor'
import Courtyard from './Courtyard'
import Finale from './Finale'
import { Gallery } from './LastSections'
import { Lightbox, Notes } from './Community'
export default function BelowSections({ trial }) {
  const [index, setIndex] = useState(null)
  return (
    <>
      <DayStory />
      <Meet trial={trial} />
      <StudioDoor />
      <Courtyard />
      <Gallery open={setIndex} notes={<Notes />} />
      <Finale trial={trial}/>
      {index !== null && (
        <Lightbox
          index={index}
          setIndex={setIndex}
          close={() => setIndex(null)}
        />
      )}
    </>
  )
}
