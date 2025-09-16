import React from 'react'
import {LoaderCircle} from 'lucide-react'

const Loader = () => {
  return (
    <div className='flex items-center justify-center h-screen absolute top-0 bg-white w-screen'>
        <LoaderCircle className='animate-spin'/>
    </div>
  )
}

export default Loader
