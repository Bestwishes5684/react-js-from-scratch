import { differences } from '../data';
import TraningButton from '../components/Button/TraningButton';
import { useState } from 'react';


export default function DifferencesSection(){
   
    const [content,setContent] = useState('Нажми на кнопку')
     
      function handleClick(type){
     
       setContent(type)
      }


    return(
            
        <section>

            <h3>О чём?</h3>

            <TraningButton isActive={content === 'way'} onClick={()=>handleClick('way')}>Подход</TraningButton>
            <TraningButton isActive={content === 'easy'}onClick={()=>handleClick('easy')}>Доступность</TraningButton>
            <TraningButton isActive={content === 'program'}onClick={()=>handleClick('program')}>Концентрация</TraningButton>

          {content? (<p>{differences[content]}</p>
          ):(
            <p>Нажми на кнопку</p>
          )}

           
        </section>
    )
}