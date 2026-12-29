import {useEffect,useState} from 'react';
export function useTheme(){
 const[theme,setTheme]=useState('dark');
 useEffect(()=>{const saved=document.documentElement.dataset.theme;setTheme(saved==='light'?'light':'dark');},[]);
 function toggle(){const next=theme==='dark'?'light':'dark';setTheme(next);document.documentElement.dataset.theme=next;try{localStorage.theme=next}catch{}}
 return [theme,toggle];
}
