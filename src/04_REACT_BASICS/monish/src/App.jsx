import './App.css'


function IsOdd({num}){

  if (num % 2 == 0){
    return <div>even</div>
  } else {
    return <div>odd</div>
  }

}

function Hello(props){
  const greeting = props.greeting
  const subject = props.subject
  return(
    <div>
      {greeting} {subject}
    </div>
  )
}

function ReadList(list){
  return (
    <ul>{list}</ul>
  );
}

function ChildComponent() {
  return (
    <div>I am a child!</div>
  )
}

function App() {
  const name = 'Monish'
  const num = 456

  const people = [
    'Me',
    'Myself',
    'and I'
  ];

  return (
    <>
      <h1>Variable instead of plain text</h1>
      <p>{name}</p>

      <h1>Conditional Rendering</h1>
      <IsOdd num={num}/>

      <h1>Using props</h1>
      <Hello greeting={'Hello'} subject={'World!'}/>

      <h1>Looping through a list</h1>
      <ReadList list={people}/>



    </>
  )

}

export default App
