import React from 'react'
import Konyv from './Konyv'

export default function Konyvek(props) {
  return (
    <div className="row">
        {
            props.KonyvLista.map((adat,index) => {
                return <Konyv adat={adat} key={adat} index={index} kosarbafv={props.kosarbafv}/>
            }
        )
        }
    </div>
    
  )
}
