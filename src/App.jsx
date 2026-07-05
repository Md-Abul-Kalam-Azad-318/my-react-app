import React from 'react'
import './App.css'
import ExploreDyData from './components/ExploreDyData/ExploreDyData'




function App() {
  return (
    <div>
      <ExploreDyData name='Abul' age='50' profession='Engineer'></ExploreDyData>
      <ExploreDyData name='Kabul' age='30' profession='Doctor'></ExploreDyData>
      <ExploreDyData name='Habul' age='20' profession='Electrical technicial'></ExploreDyData>
      <ExploreDyData name='Babul' age='15' profession='Student'></ExploreDyData>
    </div>
  )
}

export default App
