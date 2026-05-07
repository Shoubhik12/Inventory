import {useDispatch , useSelector } from "react-redux"
import { fetchInventory } from "../actions"
import { useEffect } from "react"


const Inventory = ()=>{
   const dispatch = useDispatch()
   const inventory = useSelector(state=>state.inventory)

   useEffect(()=>{
       dispatch(fetchInventory())
   },[])

   console.log(inventory)

   return(
    <div>
        <h1>Inventory</h1>
        <ul>
            {inventory.map((item,index)=><li>{item.itemName}  {item.itemQuantity}</li>)}
        </ul>
        <h2>Total Inventory Items: {inventory.length}</h2>
    </div>
   )
}

export default Inventory