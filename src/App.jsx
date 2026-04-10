import { useState } from 'react'
import Header from './components/Header/Header';
import StringProp from './components/StringProp';
import RenderList from './components/lists-array/renderList';
import ObjectList from './components/lists-array/ObjectList';


function App() {
  const firstName = "erina";
  const lastName = "hyseni";



  return (
    <>
      <Header />
      <h1>first line in react js</h1>
      <h2>test another</h2>
      <label htmlFor="name">name</label>
      <input type="text" id='name' />
      <StringProp firstName={firstName} lasName={lastName} />
      <ObjectList />
    </>
  )
}

export default App
