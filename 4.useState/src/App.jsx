import { useState } from 'react'
import './App.css'

function App() {
  const [firstName, setFirstName] = useState('Buse');
  const [lastName, setLastName] = useState('Yılmaz');
  const [names, setNames] = useState(["Enes", "Mahmut", "Tuğba", "Meryem"])
  const [userInfo, setUserInfo] = useState({ userName: "ebayram", password: "12345" })
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);
  const handleChange = () => {
    setFirstName('Ayşenur')
  }
  const arttir = () => {
    setCount(count + 1);
  }
  const azalt = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  }
  return (
    <div>
      <div>{firstName}</div>
      <div><button onClick={handleChange}>İsmi Değiştir</button></div>
      <div>{names.map((name, index) => (
        <div key={index}>{name}</div>
      ))}</div>
      <div>{show ? <div>{userInfo.userName} {userInfo.password}</div> : 'Bilgileri gösterme'}</div>
      <div>{count}</div>
      <div><button onClick={arttir}>Arttır</button></div>
      <div><button onClick={azalt}>Azalt</button></div>
    </div>
  )
}

export default App
