import { useState } from 'react'
import Header from "./components/Header/Header";


function App() {
  const firstName = "erina"



  return (
    <>
      <Header />
      <h1>first line in react js</h1>
      <h2>test another</h2>
      <label htmlFor="name">name</label>
      <input type="text" id='name' />
    </>
  )
}

export default App
