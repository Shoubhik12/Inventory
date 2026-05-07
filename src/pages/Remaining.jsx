import {useDispatch , useSelector } from "react-redux"
import { fetchRemoved ,fetchInventory } from "../actions"
import { useEffect } from "react"


const Remaining = ()=>{
   const dispatch = useDispatch()
   const removed = useSelector(state=>state.removed)
   const inventory = useSelector(state=>state.inventory)
   useEffect(()=>{
       dispatch(fetchRemoved())
   },[])

   useEffect(()=>{
       dispatch(fetchInventory())
   },[])

   //console.log(removed)

   return(
    <div>
        <h1>Remaining Items in Inventory</h1>
        <h2>Total Removed Items:{ inventory.length - removed.length}</h2>
    </div>
   )
}

export default Remaining