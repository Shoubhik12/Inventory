import { useState } from 'react'
import {BrowserRouter as Router, Route, Link, Routes} from 'react-router-dom'
import Inventory from './pages/Inventory'
import Removed from './pages/Removed'
import Remaining from './pages/Remaining'
import New from './pages/New'

function App() {
  

  return (
    <>
     <Router>
 <div>
  <nav>
   <ul>
    <li>
       <Link to="/inventory">Inventory</Link>
     </li>
      <li>
        <Link to="/removed">Removed Items</Link>
       </li>
       <li>
         <Link to="/remaining">Remaining</Link>
       </li>
       <li>
         <Link to="/">Add New Items</Link>
        </li>
     </ul>
  </nav>
  <Routes>
    <Route path="/inventory" element={<Inventory />} />
    <Route path="/removed" element={<Removed />} />
    <Route path="/remaining" element={<Remaining />} />
    <Route path="/" element={<New />} />
   </Routes> 
 </div>
</Router>
    </>
  )
}

export default App
