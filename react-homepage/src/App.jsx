import React from 'react'
import Section1 from './components/section1/Section1'
import img1 from './assets/about.jpeg'
import img2 from './assets/about.jpg'
import img3 from './assets/award.jpg'
import Section2 from './components/section2/Section2'
import Section3 from './components/section3/Section3'
import Section4 from './components/Section4/Footer'
const App = () => {
  const users=[
    {
      id:1,
      img:img1,
      des:'',
      tag:'React.JS',
      color:'royalblue'
    },
    {
      id:2,
      img:img2,
      des:'',
      tag:'Javascript',
      color:'pink'
    },
    {
      id:3,
      img:img3,
      des:'',
      tag:'Node.js',
      color:'green'
    },
    {
      id:4,
      img:img1,
      des:'',
      tag:'Tailwind',
      color:'brown'
    }
  ]
  return (
    <div>
      <Section1  users={users}/>
      <Section2 />
      <Section3 />
      <Section4 />
    </div>
  )
}

export default App
