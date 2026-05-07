export const addItems = (entry) => async (dispatch) => {
  try {
    const response = await fetch(" https://inventory-storage-app-backend-student-neog.replit.app/add-to-store",{
        method:"POST",
        headers:{"Content-Type":"application/json",},
        body: JSON.stringify(entry),
    },
  )
  
  const data = await response.json()

  if(data.success===true){
     dispatch({type:"ADD_ENTRY_SUCCESS",payload:data.data})
  }

  } catch (error) {
    console.log("Error adding items",error)
  }   
}


export const removeItems = (entry) => async (dispatch) => {
  try {
    const response = await fetch(" https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store",{
        method:"POST",
        headers:{"Content-Type":"application/json",},
        body: JSON.stringify(entry),
    },
  )
  
  const data = await response.json()

  if(data.success===true){
     dispatch({type:"ADD_ENTRY_SUCCESS",payload:data.data})
  }

  } catch (error) {
    console.log("Error removing items",error)
  }   
}

export const fetchInventory = () => async (dispatch) => {
    try {
        const response = await fetch("https://inventory-storage-app-backend-student-neog.replit.app/storage-items")

        const data = await response.json()

        if(data){
            dispatch({type:"FETCH_INVENTORY_SUCCESS",payload:data})
        }
    } catch (error) {
        console.error("Error fetching inventory", error)
    }
}


export const fetchRemoved = () => async (dispatch) => {
    try {
        const response = await fetch("https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store")

        const data = await response.json()

        if(data){
            dispatch({type:"FETCH_REMOVED_SUCCESS",payload:data})
        }
    } catch (error) {
        console.error("Error removed expenses", error)
    }
}