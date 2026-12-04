import './App.css'

function ChildComponent() {
  return (
    <div>
      <h1>Hello from child</h1>
      <p>This works</p>
    </div>
  )
}

function Name() {
  const first_name = "roni";
  const last_name = "serrano";
  return (
    
    <div>
      <h1> using javascript variables in react </h1>
          <p>{first_name} {last_name}</p>
    </div>
  )
  
}

function OddComponent() {
  const num = 1;
  let content = "";

  if (num %0 == 1) {
    content = "odd";
  } else {
    content = "even";
  }
  
  return (
    <div>
      <h1> conditonally rendering an odd component</h1>
        <p>{content}</p>
    </div>
  )
}

function Greeting(props) {
  return (
    <p> hello tamuhack! </p>
  )

}

function LoopingList() {
  const people = [
    'eric',
    'justin',
    'monish'
  ];
  
  const listitems = people.map(person => <li>{person}</li>)
  
  return <ul>{listitems}</ul>;
}


function MyButton() {
  function handleClick() {
    alert('BOIIII');
  }

  return (
    <button onClick={handleClick}>
      click ts
    </button>
  );
}


function App() {



  return (

    <body>
      
      <div>
      
        <Name />
        <OddComponent />
        <h1> using props</h1>
        <Greeting />
        <h1> list rendering </h1>
        <LoopingList />
        <h1> event response</h1>
        <MyButton />
  

      </div>   
      
    </body>


  )  
}

export default App
