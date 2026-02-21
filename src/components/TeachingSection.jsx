import WayToTeach from '../components/WayToTeach';
import { ways} from '../data';


export default function TeachingSection(){
    
    return(

    <section>
        <h3>Я туда сюда</h3>
            <ul>
                {ways.map((way)=>{
                    return(
                     <WayToTeach key={way.title} {...way}/> 
                    );
                  })}
            </ul>
    </section>)
}