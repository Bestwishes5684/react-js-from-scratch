import  "./TraningButton.css"


export default function TraningButton({children,onClick,isActive}){
    

    return(

    <button 
     className={isActive ? 'button active' : 'button'} 
     onClick={onClick}>
        {children}
    </button>
    )
    
}