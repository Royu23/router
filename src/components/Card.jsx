import React from 'react'
const Card =({items})=>{
   return (
    <div>
      {items.map((items)=>(
        <div key={items.id}>
      
      <img src={items?.image}></img>
    <h3>${items?.name}</h3>
    <h3>${items?.designation}</h3>
    <h3>${items?.place}</h3>
    </div>
  ))}
  </div>
  )

}


export default Card