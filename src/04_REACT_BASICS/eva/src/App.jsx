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

function App() {
  const fn = "eva"
  const ln = "cao"

  return (
    <div>
      <h2>Using Javascript variables in React</h2>
      {fn} {ln} {/* jsx compiles to js so use js for comments; js goes in curly braces */}
      <h2>Conditonally rendering an odd component </h2>
      <ConditionalRenderList count={5}/>
      <h2>Using props</h2>
      <h2>Looping through a list</h2>
      <h2>Calling an event</h2>
    </div>
  )
}

export default App
