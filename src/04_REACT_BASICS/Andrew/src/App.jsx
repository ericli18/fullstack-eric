import './App.css'


function Render(num){
  if (num%2==0){
    return <BadImage/>
  } else {
    return <GoodImage/>
  }
}

function BadImage(){
  return (
    <img
    src="/public/angry.png"
    alt="somthings fucked but bad"
    width="100"
    />
  )
}

function GoodImage(){
  return (
    <img
    src="/public/happy.jpg"
    alt="somthings fucked but good"
    width="100"
    />
  )
}



function Andrew(props) {
  const name = props.name
  const smart = props.smart
  return (
    <p>{name} is {smart} units smart</p>
  )
};



function listrender(){
  const people = [
    "Andrew",
    "Ananya",
    "Aeric"
  ];

  const listItems = people.map(person => <li>{person}</li>);
  return (<ul>{listItems}</ul>)
};

function MyButton() {
  function handleClick() {
    alert('hell yea');
  }

  return (
    <button onClick={handleClick}>
      Click this bih
    </button>
  );
}

function App(){
  let Name = "Andrew"
  let lsname = "Blair"
  let num = 1


  return(
    <body>
      <h2>Using variables</h2>
      <p>Hello, {Name} {lsname} </p>

      <h2>Conditional rendering</h2>
      <p>{Render(num)}</p>

      <h2>Using props</h2>
      <Andrew name={"Justin"} smart={"100"}/>

      <h2>List Rendering</h2>
      {listrender()}

      <h2>Button</h2>
      {MyButton()}
    </body>
  )
}
export default App