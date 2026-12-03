////KEY LOGGER display the last key pressed anywhere on the page 
import {useEffect, useState} from 'react';
export default function KeyLogger(){
  const [key, setKey] = useState('');

  useEffect(()=>{
    const onKeyDown = (e:KeyboardEvent)=> setKey(e.key);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  },[]);
  return <p>last Key:{key|| "none yet"}</p>;
}

///////

 