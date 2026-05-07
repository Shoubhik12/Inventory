const initialState = {
    inventory: [],
    removed: [],
    remaining: [],
}

const inventoryReducer = (state=initialState,action)=>{
    switch(action.type){
        case "FETCH_INVENTORY_SUCCESS":
            return{
                ...state,
                inventory:action.payload,
            }
        case "FETCH_REMOVED_SUCCESS":
            return{
                ...state,
                removed:action.payload,
            }
        case "FETCH_REMAINING_SUCCESS":
            return {
                ...state,
                remaining: action.payload,
            }
        case "ADD_ENTRY_SUCCESS":
            if (action.payload.entryType === "inventory") {
                return {
                    ...state,
                    inventory: [...state.inventory, action.payload],
                }
            }
            return {
                ...state,
                removed: [...state.removed, action.payload],
            }
        default:
            return state
    }
}

export default inventoryReducer