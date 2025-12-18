
import REACT, { useState } from 'react'

function App() {
  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])






  function submithandler(e){
    e.preventDefault();
    console.log('form submitted');
    const copytask=[...task]
    copytask.push({title,details})

    settask(copytask)

    settitle('');
    setdetails('');

  }


  const deleteNote=(idx)=>{
    const copy=[...task]
    copy.splice(idx,1)
    settask(copy)


  }
  
  return (
    <div className='h-screen bg-black text-white'>
    <form className='flex flex-col p-10 gap-4' 
    onSubmit={(e)=>{
      submithandler(e);
    }}
    >
      <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>


      <input
       className='text-white  border-2 px-5 w-full outline-none rounded' 
       type="text" 
       placeholder='Enter Notes heading'
       onChange={(e)=>{
        settitle(e.target.value)

       }} value={title}/>


       <textarea type='text' 
       className='px-5 w-full font-medium h-32 py-2 flex items-start border-2 outline-none rounded'
       placeholder='Write Details here'
       value={details}
       onChange={(e)=>{
        setdetails(e.target.value)
       }}>
      
      {/* <button className='bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded'>Add Note</button> */}

       </textarea>

       <button className='bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded'>Add Note</button>

    </form>

    <div className='lg:w-1/2 lg:border-l-2  p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {task.map(function (elem, idx) {

            return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
         </div>


    </div>
  )
}

export default App
