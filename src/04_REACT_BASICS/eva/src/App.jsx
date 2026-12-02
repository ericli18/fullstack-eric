import './App.css'

function ConditionalRender({ n }) {
  if (n % 2 == 0) {
    return <li>Even</li>
  }
  else {
    return <li>Odd</li>
  }
}

function ConditionalRenderList({ count }) {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push(<ConditionalRender n={i}/>);
  }
  return <ol>{items}</ol>;
}

function SameProp({ content }) {
  return <div>{content}</div>
}

function ListLoop() {
  const names = ["Annie", "Bella", "Katelyn"]
  return (
    <ul>
      {names.map(name => <li>{name}</li>)}
    </ul>
  )
}

function App() {
  const fn = "eva"
  const ln = "cao"

  const content = "hello world!"

  const handleClick = () => {
    alert(content)
  }

  return (
    <div>
      <h2>Using Javascript variables in React</h2>
      {fn} {ln} {/* jsx compiles to js so use js for comments; js goes in curly braces */}
      <h2>Conditonally rendering an odd component </h2>
      <ConditionalRenderList count={5}/>
      <h2>Using props</h2>
      <SameProp content = {content}/>
      <h2>Looping through a list</h2>
      <ListLoop/>
      <h2>Calling an event</h2>
      <button onClick={handleClick}>alert !</button>
    </div>
  )
}

export default App
