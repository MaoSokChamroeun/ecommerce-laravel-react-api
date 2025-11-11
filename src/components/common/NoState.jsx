import React from 'react'

const NoState = ({text = 'Record Not Found'}) => {
  return  (
    <div className='text-center py-5'>
      <h1>
       {text}
      </h1>
    </div>
  )
}

export default NoState
