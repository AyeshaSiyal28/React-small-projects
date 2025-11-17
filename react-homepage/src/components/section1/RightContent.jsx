import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full flex rounded-4xl gap-10 overflow-x-auto'>
        {
          props.users.map(function(elem,idx){
             return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>
          })
        }
      
    </div>
  )
}

export default RightContent
