import React, { useState } from 'react'

function App() {

  const [title,settitle]=useState('')
  const [details,setdetails]=useState('')
  const [task,settask]=useState([])

  const submitHandler=(e)=>{
    e.preventDefault()
    const copyTask=[...task];
    copyTask.push({title,details})
    settask(copyTask)
    console.log(task);
    
    
    settitle('')
    setdetails('')
  }

  return (
    <div className='h-screen flex-col lg:flex  bg-black text-white '>
      
     <form onSubmit={(e)=>
      { submitHandler(e)}
     } className='flex items-start  flex-col gap-4 p-10  '>
      <h1 className='text-3xl font-bold'>Add Notes</h1>

      <input type="text" className='px-5 w-full py-2  font-medium border-2 rounded outline-none' placeholder='Enter Notes Heading' value={title} onChange={(e)=>{
        settitle(e.target.value)
      }}/>

      <textarea type="text"  className='px-5 w-full h-32 py-2 font-medium border-2 rounded outline-none' placeholder='Write details' value={details} onChange={(e)=>{
        setdetails(e.target.value)
      }}/>

      <button className='bg-white w-full active:scale-95 font-medium text-black px-5 py-2 rounded '  >Add Notes</button>
     </form>
     <div className='lg:w-full h-full p-10'>
     <h1 className='text-3xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap gap-5 m-5 overflow-auto h-full'>
       {task.map(function(elem,idx){
        return  <div key={idx} className=" relative h-52 w-90 bg-cover rounded-2xl text-black py-17 px-10 bg-[url('https://www.nicepng.com/png/detail/67-679001_notes-document-notepad-office-reminder-sticky-note-paper.png')]"><h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>

        <p className='mt-2 leading-tight font-medium text-gray-500'>{elem.details}</p>
        </div>
        
      })}
      </div>
     </div>
    </div>
  )
}

export default App

