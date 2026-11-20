import { useState } from 'react'
import './App.css'

function CondRender() {
  let num = 1
  if (num % 2 == 0) {
    return (
      <div>Even</div>
    )
  }
  else if (num % 2 == 1) {
    return (
      <div>Odd</div>
    )
  }
}

function CompWithProps(props) {
  return (
    <div>{props.text}</div>
  )
}

function ListComp(props) {
  var list = props.list;

  return (
    <ul>
      {list.map((item) => {
        return <li key={item}>{item}</li>
      }) }
    </ul>
  )
}

function EventHandling({ clickFunc }) {
  return (
    <button onClick={clickFunc}>Click me!</button>
  )
}

function StateTest() {
  let [count, setCount] = useState(0);
  return (
    <button onClick={() => {setCount(count + 1)}}>
      Clicked {count} times
    </button>
  )
}


function App() {
  const name = "Lucius";

  let OnClick = () => {
    alert("hi")
  }

  return (
    <>
      <h2>variable</h2>
      <p>{ `${name}`}</p>
      <h2>Conditional rendering</h2>
      <CondRender />
      <h2>Child component with props</h2>
      <CompWithProps text="Hi!" />
      <h2>List rendering</h2>
      <ListComp list={["something", "something else"]}/>
      <h2>Event handling</h2>
      <EventHandling clickFunc={OnClick} />
      <h2>state</h2>
      <StateTest />
    </>
  )
}

export default App
