import { useState } from 'react'
import './App.css'

function App() {

  const [num,setNum]=useState(0);
  const [arr,setArr]=useState([1,2,3,5]);
  
  const changeArr=()=>{
    const newArr=[...arr,4];
    //newArr.push(4);
    console.log('NewArr '+newArr);
    console.log('orignal arr '+arr);
    
  }
  const incBy1=()=>{
    setNum(num+1);
  }
  
  const decBy1=()=>{
    setNum(num-1);
  }

  const jumpBy5=()=>{
    setNum(num+5)
  }
  return (
    <><div className='h-[100vh] w-[100vw] p-4 flex flex-col items-center justify-center gap-6'>
      
        <h1>{num}</h1>
        <div className="flex flex-wrap gap-2 max-w-3xl justify-between">
          <button className='basis-[45%]' onClick={incBy1}>Inc</button>
          <button className='basis-[45%]' onClick={decBy1}>Dec</button>
          <button className='basis-full' onClick={jumpBy5}>Jump By 5</button>
          <button onClick={changeArr}>click</button>
        </div>
    </div>
    </>
  )
}

export default App
