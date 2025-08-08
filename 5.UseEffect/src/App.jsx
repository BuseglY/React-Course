import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState('');
  useEffect(() => {
    console.log("her zaman çalışır")
  })
  useEffect(() => {
    console.log("ilk render edildiğinde çalışır")
  }, [])
  useEffect(() => {
    console.log("ilk render edildiğinde ve FirstName state değeri değiştiğinde çalışır.")
  }, [firstName])
  useEffect(() => {
    console.log("İlk render edildiğinde ve LastName state değeri değiştiğinde çalışır")
  }, [lastName])
  useEffect(() => {
    console.log("İlk render edildiğinde, FirstName ve LastName state değeri değiştiğinde çalışır")
  }, [firstName, lastName])
  return (
    <div>
      <div><button onClick={() => setFirstName("Buse")}>Adı Değiştir</button></div>
      <div><button onClick={() => setLastName("Yılmaz")}>Soyadı Değiştir</button></div>
    </div>
  )
}

export default App
