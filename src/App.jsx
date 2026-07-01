import { useState } from 'react'
import './App.css'

import ExploreDyData from './components/ExploreDyData/ExploreDyData'



function App() {
  return (
   <div className="App">
      <h1>Hello World!</h1>
       
      <ExploreDyData name='Abul' age='40' profession='Engineer'></ExploreDyData>
      <ExploreDyData name='Babul' age='20' profession='Student'></ExploreDyData>
      <ExploreDyData name='Kabul' age='15' profession='Aprentice'></ExploreDyData>
      <ExploreDyData name='Habul' age ='25' profession='Doctor'></ExploreDyData>         
      

   </div>
  )
}

export default App
