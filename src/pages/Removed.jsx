import {useDispatch , useSelector } from "react-redux"
import { fetchRemoved } from "../actions"
import { useEffect } from "react"


const Removed = ()=>{
   const dispatch = useDispatch()
   const removed = useSelector(state=>state.removed)

   useEffect(()=>{
       dispatch(fetchRemoved())
   },[])

   console.log(removed)

   return(
    <div>
        <h1>Removed Items From Inventory</h1>
        <ul>
            {removed.map((item,index)=><li>{item.itemName}  {item.itemQuantity}</li>)}
        </ul>
        <h2>Total Removed Items:{ removed.length}</h2>
    </div>
   )
}

export default Removed