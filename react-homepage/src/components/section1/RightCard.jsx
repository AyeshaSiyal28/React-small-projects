import React from 'react'
const RightCard = (props) => {
  return (
    <div className='h-full shrink-0 w-80 rounded-4xl overflow-hidden relative'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      <div className='absolute top-0 left-0 p-8 h-full w-full flex flex-col justify-between'>
        <h2 className='bg-white text-xl text-black font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
        <div>
            <p className='text-white text-shadow-2xs text-xl leading-relaxed mb-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Saepe, modi facilis at obcaecati vitae ea! Commodi aliquid necessitatibus beatae totam esse </p>
            <div className='flex justify-between'>
            <button style={{backgroundColor:props.color}} className='px-8 py-2 rounded-full font-medium text-white'>{props.tag}</button>
            <button style={{backgroundColor:props.color}} className='text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>
      </div>    
    </div>
  )
}

export default RightCard
