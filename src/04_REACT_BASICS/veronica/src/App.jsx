import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function Christmas(props) {
  return <h1>Merry Christmas, {props.name}!</h1>;
}

function App() {
  const name = "Veronica"
  let month = 12;
  let christmas;
  
  const people = [
    {name: 'Veronica', gender: 'F'},
    {name: 'Ananya', gender: 'F'},
    {name: 'Lucius', gender: 'M'},
    {name: 'Justin', gender: 'M'},
    {name: 'Andrew', gender: 'M'},
    {name: 'Monish', gender: 'M'},
    {name: 'Eric', gender: 'M'},
  ];

  if (month == 12) {
      christmas = "It's Christmas time!!!"
  } 
  else {
      christmas = "It's not Christmas time :("
  }

  return (
    <div>
      <h1>Hello my name is {name}!</h1>

      <h2>{christmas}</h2>

      {people.map((person) => (
      <Christmas name={person.name} />
      ))}
    
    </div>
  )
}

export default App
