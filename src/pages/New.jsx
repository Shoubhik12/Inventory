import { useState } from "react"
import {useDispatch} from "react-redux"
import { addItems,removeItems } from "../actions"

const New = ()=>{
    const dispatch = useDispatch()
    const [name,setName] = useState("")
    const [quantity,setQuantity] = useState("")
    const [entryType,setEntryType] = useState("")

     const handleAddEntry = (e) =>{
     e.preventDefault()
     if(entryType=="add"){
        dispatch(addItems({itemName:name,itemQuantity:parseFloat(quantity),entryType}))
     }

     else{
          dispatch(removeItems({itemName:name,itemQuantity:parseFloat(quantity),entryType}))
     }
   
     setName("")
     setQuantity("")
     setEntryType("add")
   }


  
     return(
        <div>
            <h1>Inventory Admin App</h1>
            <form>
                <div>
                    <label>Item Name</label>
                    <br />
                    <input type="text" value={name}  onChange={(e)=>setName(e.target.value)} />
                </div>
                <br />
                <div>
                    <label>Item Quantity:</label>
                    <br />
                    <input type="number" value={quantity} onChange={(e)=>setQuantity(e.target.value)} />
                </div>
                <br />
                <div>
                    <label>Entry Type:</label>
                    <br />
                    <select value={entryType} onChange={(e)=>setEntryType(e.target.value)}>
                        <option value="add">Add to Storage</option>
                        <option value="remove">Remove to Storage</option>
                    </select>
                </div>
                <br />
                <button onClick={handleAddEntry}>Add Items Data</button>
            </form>
        </div>
    )
}

export default New