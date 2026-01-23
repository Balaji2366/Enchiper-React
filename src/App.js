function Hello() {
  return <h1>Hello React</h1>;
}
function Welcome() {
  return <h1>Welcome to React Class</h1>;
}
function Header() {
  return <h1>I am Balaji</h1>;
}
function Two() {
  return (
    <div>
      <h2>First JSX Element</h2>
      <p>Second JSX Element</p>
    </div>
  );
}
function Name() {
  return <h2>My name is Balaji</h2>;
}
function Nam() {
  let a="Balaji";
  return <h2>Hello {a}</h2>;
}
function Sum() {
  return <h2>{10 + 20}</h2>;
}
function Admin() {
  let isAdmin = true;
  if (isAdmin) {
    return <h2>Admin User</h2>;
  } else {
    return <h2>Not Admin</h2>;
  }
}
function User(props) {
  return <h2>User Name: {props.name}</h2>;
}
function Twop({ name, age }) {
  return (
    <h2>
      Name: {name} 
       Age: {age}
    </h2>
  );
}
function Title({ title }) {
  return <h1>{title}</h1>;
}
function Button({ label }) {
  return <button>{label}</button>;
}
function Login({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h2>Logged In</h2>;
  } else {
    return <h2>Logged Out</h2>;
  }
}
function Info({user}) {
  return (
    <h2>
      Name: {user.name} <br />
      Email: {user.email}
    </h2>
  );
}
function Skill({ skills }) {
  return (
    <ul>
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
}
function Use() {
  return (
    <>
      <User name="Balaji" />
      <User name="Dharaneesh" />
      <User name="Godwin" />
    </>
  );
}
function Head({ title, description }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
function Child1({ data }) {
  return <p>Child 1: {data}</p>;
}
function Child2({ data }) {
  return <p>Child 2: {data}</p>;
}
function Parent() {
  let message = "Hello from Parent";
  return (
    <>
      <Child1 data={message} />
      <Child2 data={message} />
    </>
  );
}
function Child({ clickFunc }) {
  return <button onClick={clickFunc}>Click Me</button>;
}
function Parent1() {
  function showAlert() {
    alert("Button clicked!");
  }
  return <Child clickFunc={showAlert} />;
}
function Content({ msg }) {
  return <p>Content: {msg}</p>;
}

function Footer({ msg }) {
  return <p>Footer: {msg}</p>;
}
function App() {
  return (
    <div>
      <Hello />
      <Welcome />
      <Header />
      <Two />
      <Name />
      <Nam />
      <Sum />
      <Admin />
      <User name="Balaji" />
      <Twop name="Balaji" age={22} />
      <Title title="Welcome to My Page" />
      <Button label="Submit" />
      <Login isLoggedIn={true} />
      <Login isLoggedIn={false} />
      <Info user={{ name: "Balaji", email: "balajikumaravel05c@gmail.com" }} />
      <Skill skills={['HTML', 'CSS', 'JavaScript', 'React']} />
      <Use />
      <Head title="Section 1" description="This is the first section." />
      <Head title="Section 2" description="This is the second section." />
      <Head title="Section 3" description="This is the third section." />
      <Parent />
      <Parent1 />
      <Content msg="This is my area." />
      <Footer msg="Thank
       you." />
      



    </div>
  );
}
export default App;
