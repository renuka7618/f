1.(a)Write a ExpressJS program to define a route, Handling Routes, Route Parameters, Query Parameters and URL building

const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
  res.send('Welcome to the Home Page!');
});
app.get('/about', (req, res) => {
  res.send('This is the About Page.');
});
app.get('/contact', (req, res) => {
  res.send('This is the Contact Page.');
});
app.get('/user/:id', (req, res) => {
  const userId = req.params.id; // access route parameter
  res.send(`User ID received: ${userId}`);
});
app.get('/search', (req, res) => {
  const name = req.query.name;
  const age = req.query.age;
  res.send(`Search results for Name: ${name}, Age: ${age}`);
});
app.get('/build-url', (req, res) => {
  const url = `${req.protocol}://${req.get('host')}/user/123`;
  res.send(`Dynamically built URL: ${url}`);
});
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
	(b)Write a ReactJS program for sharing data between components.

import React, { useState } from "react";
function Child({ data }) {
  return <h3>Message from Parent: {data}</h3>;
}
function App() {
  const [message, setMessage] = useState("Hello from Parent!");
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>ReactJS Data Sharing Example</h2>
      <Child data={message} />
    </div>
  );
}
export default App;

	2. (a)Write a React JS program to work with props and states.

import React, { useState } from "react";
function Child(props) {
  return <h3>Hello, {props.name}!</h3>;
}
function App() {
  const [count, setCount] = useState(0);
return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>ReactJS Props and State Example</h2>
      <Child name="shyam" /> {/* Props */}
      <p>Count Value: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
export default App;

	(b)Write a React JS program to add styles (CSS & Sass Styling) and display data.
	
File:App.js
import React from "react";
import "./App.css"; // CSS file import
function App() {
  const students = ["Snehal", "Ravi", "John"];
  return (
    <div className="container">
      <h2 className="heading">ReactJS Styling Example</h2>
      <ul>
        {students.map((s, index) => (
          <li key={index}>{s}</li>
        ))}
      </ul>
    </div>
);
}export default App;

File: App.css
.container {
  text-align: center;
  background-color: #f0f8ff;
  padding: 20px;
  border-radius: 10px;
}
.heading {
  color: darkblue;
  font-family: Arial, sans-serif;
}

3(a) ExpressJS Program using a Templating Engine (EJS)

app.js:
const express = require('express');
const app = express();
const port = 3000;
app.set('view engine', 'ejs');
app.get('/', (req, res) => {
  res.render('index', { name: 'eren yeger', message: 'Welcome to Express with EJS!' });
});
app.get('/about', (req, res) => {
  res.render('about', { title: 'About Page', info: 'This is rendered using EJS template.' });
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
views.ejs:
<!DOCTYPE html>
<html>
  <head>
    <title>Home</title>
  </head>
  <body style="text-align:center;">
    <h2><%= message %></h2>
    <h3>Hello, <%= name %>!</h3>
    <a href="/about">Go to About Page</a>
  </body>
</html>
views.ejs:
<!DOCTYPE html>
<html>
  <head>
    <title><%= title %></title>
  </head>
  <body style="text-align:center;">
    <h2><%= info %></h2>
    <a href="/">Back to Home</a>
  </body>
</html>

3(b) ReactJS Program to Render HTML to a Web Page
import React from "react";

function App() {
  const title = "Welcome to ReactJS!";
  const description = "Rendering HTML elements dynamically using JSX.";
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>{title}</h2>
      <p>{description}</p>
      <ul>
        <li>React uses JSX</li>
        <li>JSX allows HTML inside JavaScript</li>
        <li>Easy to render dynamic content</li>
      </ul>
    </div>
  );
}export default App;

4(a) ExpressJS Program to Show the Working of Middleware
const express = require('express');
const app = express();
const port = 3000;
function logger(req, res, next) {
  console.log(`Request Method: ${req.method}, URL: ${req.url}, Time: ${new Date()}`);
  next(); // passes control to the next middleware or route handler
}
app.use(logger);
app.get('/', (req, res) => {
  res.send('Welcome to Home Page!');
});
app.get('/about', (req, res) => {
  res.send('This is the About Page.');
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

4(b) ReactJS Program for Responding to Events
import React, { useState } from "react";
function App() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
const handleMouseOver = () => {
    alert("Mouse hovered over the text!");
  };  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2 onMouseOver={handleMouseOver}>ReactJS Event Handling Example</h2>
      <p>Button clicked {count} times</p>
      <button onClick={handleClick}>Click Me</button>
</div>
  );
}export default App;

5(a) ExpressJS Program for User Authentication
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;
app.use(bodyParser.urlencoded({ extended: true }));
const user = {
  username: "admin",
  password: "12345"
};
app.get("/", (req, res) => {
  res.send(`
    <h2>Login Page</h2>
    <form method="POST" action="/login">
      <label>Username:</label><br/>
      <input type="text" name="username" /><br/>
      <label>Password:</label><br/>
      <input type="password" name="password" /><br/><br/>
      <input type="submit" value="Login" />
    </form>
  `);
});
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === user.username && password === user.password) {
    res.send("<h3>Login Successful! Welcome " + username + " 😊</h3>");
  } else {
    res.send("<h3>Invalid Credentials ❌</h3>");
  }
});
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
5(b) MongoDB Queries for CRUD Operations
1️⃣ Create (Insert Document)
db.students.insert({
  name: "Ravi",
  age: 21,
  course: "BBA"
})
2️⃣ Read (Find Document)
db.students.find()
db.students.find({ name: "Ravi" })  // To find a specific record:
3️⃣ Update (Modify Document)
db.students.update(
  { name: "Ravi" }, 
  { $set: { age: 22 } }
)
4️⃣ Delete (Remove Document)
db.students.remove({ name: "Ravi" })

6(a) ExpressJS Program — Accept, Retrieve, and Delete Data using HTTP Methods
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;
app.use(bodyParser.json());
let users = [
  { id: 1, name: "Ravi" },
  { id: 2, name: "Sneha" }
];
app.post("/users", (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.send("User added successfully!");
});
app.get("/users", (req, res) => {
  res.json(users);
});
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter(user => user.id !== id);
  res.send(`User with id ${id} deleted successfully.`);
});
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

6(b) MongoDB Queries — Create & Drop Databases and Collections
1️⃣ Create a Database
    use collegeDB
2️⃣ Create a Collection
db.createCollection("students")
3️⃣ Insert Data into Collection
db.students.insert({ name: "Ravi", age: 21, course: "BBA" })
4️⃣ View Collections
show collections
5️⃣ Drop a Collection
db.students.drop()
6️⃣ Drop a Database
db.dropDatabase()


7(a) ReactJS Program for Conditional Rendering

import React, { useState } from "react";
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Conditional Rendering Example</h2>
      {isLoggedIn ? (
        <h3>Welcome, User 😊</h3>
      ) : (
        <h3>Please Login 🔐</h3>
      )}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>
    </div>
  );
}export default App;

7(b) ReactJS Program for Rendering Lists
import React from "react";
function App() {
  const students = ["Ravi", "Sneha", "Kiran", "Anita"];
return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>List Rendering Example</h2>
      <ul>
        {students.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}export default App;


8(a) ExpressJS Program to Work with Form Data

const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;
app.use(bodyParser.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.send(`
    <h2>Student Form</h2>
    <form method="POST" action="/submit">
      Name: <input type="text" name="name"><br/><br/>
  Age: <input type="text" name="age"><br/><br/>
      <input type="submit" value="Submit">
    </form>
  `);
});
app.post("/submit", (req, res) => {
  const { name, age } = req.body;
  res.send(`<h3>Received Data:</h3>
            <p>Name: ${name}</p>
            <p>Age: ${age}</p>`);
});
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
8(b) ReactJS Program for Writing Markup with JSX
import React from "react";
function App() {
  const name = "Naruto";
  const course = "spaceX";
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>JSX Markup Example</h2>
      <p>Hello, my name is {name}.</p>
      <p>I am studying {course}.</p>
    </div>
  );
}export default App;

9(a) ReactJS Program — Routing to Different Pages using React Router
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
function Home() {
  return <h3>Welcome to Home Page 🏠</h3>;
}
function About() {
  return <h3>This is the About Page ℹ️</h3>;
}
function Contact() {
  return <h3>Contact us at: info@example.com 📧</h3>;
}
function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>React Router Example</h2>
        {/* Navigation Links */}
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>
{/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}export default App;

9(b) ReactJS Program — Updating the Screen

import React, { useState } from "react";
function App() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Screen Update Example</h2>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}export default App;

10(a) ReactJS Program — Creating and Nesting Components (Function & Class)
import React from "react";
function Student(props) {
  return <h3>Student Name: {props.name}</h3>;
}
class College extends React.Component {
  render() {
    return (
      <div>
        <h2>College: {this.props.collegeName}</h2>
        {/* Nesting functional component inside class component */}
        <Student name="Rishitha" />
      </div>
    );
  }
}
function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>ReactJS Components Example</h2>
      <College collegeName="ABC College" />
    </div>
  );
}export default App;
10(b) MongoDB Queries — Using find(), limit(), sort(), createIndex(), aggregate()
1️⃣ Find Records
db.students.find()
2️⃣ Limit Results
db.students.find().limit(2)
3️⃣ Sort Records
db.students.find().sort({ name: 1 })
4️⃣ Create Index
db.students.createIndex({ name: 1 })
To check indexes: db.students.getIndexes()
5️⃣ Aggregate Records
db.students.aggregate([
  { $group: { _id: "$course", total: { $sum: 1 } } }
])

