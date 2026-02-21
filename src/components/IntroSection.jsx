import React from "react"

/* export default function IntroSection(){
    return(
        <section>
            <h1 className="centered">
                ДАДА
            </h1>

            <h3 className="centered" style={{color:'#666'}}>
            НЕТ НЕТ
            </h3>
        </section>
    )
}
 */
export default function IntroSection(){
    return React.createElement('section',null,[
    React.createElement('h1',{className:'centered',style:{color:'#666'}},'DADDA'),
    React.createElement('h3',{className:'centered',style:{color:'#666'}},'NETNET')
    ])  
}