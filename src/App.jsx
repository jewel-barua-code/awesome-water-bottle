import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'


const bottlesPromise = fetch('bottles.json').then(res => res.json())

function App() {

  // const bottles = [
  //   {id: 1, name: 'pink nike bottles', price: 250, color: 'pink'},
  //   {id: 2, name: 'pink nike bottles', price: 250, color: 'pink'},
  //   {id: 3, name: 'pink nike bottles', price: 250, color: 'pink'},
  //   {id: 4, name: 'pink nike bottles', price: 250, color: 'pink'},
  //   {id: 5, name: 'pink nike bottles', price: 250, color: 'pink'},
  // ]
  

  return (
    <>
      <h1>Buy some awesome bottles</h1>
      <Suspense fallback={<h3>Data is Loading....</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
      
    </>
  )
}

export default App
