
import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux'
import { addtoPastes, updateToPastes } from '../redux/pasteSlice';
const ViewPaste = () => {
  const {id} = useParams();
  const allpastes = useSelector((state)=> state.paste.pastes)
  const paste = allpastes.find((p)=> p._id === id)
  const [title , setTitle] = useState(paste.title);
  const [value , setValue] = useState(paste.content);
  
  
  return (
    <div>
      
      <div className='flex gap-7 place-content-between'>
        <input className=' w-[67%] pl-5 bg-gray-200 mt-2 p-2 rounded-2xl' type='text' disabled placeholder='enter title here' value={title} />

        {/* <button onClick={createPaste} className='p-2 rounded-2xl mt-2'>
          {
            pasteId ? "Update My Paste" : "Create My Paste"
          }
        </button> */}
      </div>
      <div>
        <textarea disabled className=' bg-gray-200 rounded-2xl mt-4 min-w-[500px] p-4' value={value} placeholder='enter Content here' onChange={(e) => setValue(e.target.value)} rows={20} />
      </div>
    </div>
  )
}

export default ViewPaste
