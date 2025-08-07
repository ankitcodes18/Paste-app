import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux'
import { addtoPastes, updateToPastes } from '../redux/pasteSlice';
const Home = () => {
  const [title , setTitle] = useState('')
  const [value , setValue] = useState('');
  const [searchparams, setSearchParams] = useSearchParams();
  const pasteId = searchparams.get('pasteId');
  const dispatch = useDispatch();
  const allpastes = useSelector((state)=>
    state.paste.pastes
  )
  function createPaste(){
    const paste = {title:title , content : value , _id : pasteId || Date.now().toString(36) , createdAt : new Date().toISOString()}
    if(pasteId){
      dispatch(updateToPastes(paste));
    }
    else{
      dispatch(addtoPastes(paste));
    }
    setTitle('');
    setValue('');
    setSearchParams({});
  }
  useEffect(()=>{
    if(pasteId){
      const paste = allpastes.find((p)=> p._id === pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  } , [pasteId])
  return (
    <div>
      
      <div className='flex gap-7 place-content-between'>
        <input className=' w-[67%] pl-5 bg-gray-200 mt-2 p-2 rounded-2xl' type='text' placeholder='enter title here' value={title} onChange={(e)=> setTitle(e.target.value)}/>

        <button onClick={createPaste} className=' bg-blue-800 text-white p-2 rounded-2xl mt-2'>
          {
            pasteId ? "Update My Paste" : "Create My Paste"
          }
        </button>
      </div>
      <div>
        <textarea className=' bg-gray-200 rounded-2xl mt-4 min-w-[500px] p-4' value={value} placeholder='enter Content here' onChange={(e) => setValue(e.target.value)} rows={20} />
      </div>
    </div>

    
  )
}

export default Home
