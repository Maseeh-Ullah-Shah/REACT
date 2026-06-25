// const div = document.querySelector("#root");

// const rh1 = React.createElement("h1",{},"Hello cohort people...........");
// console.log(rh1)
// const root = ReactDOM.createRoot(div);
// root.render(rh1);

// const p = React.createElement("p",{},"I am learning React..........");
// const btn = React.createElement("button",{},"Learn React");
// const select = document.querySelector("#root");
// const root = ReactDOM.createRoot(select);
// root.render(btn);

// import {name , add} from "./main.js";
// console.log(name,add(10,20));


// Task
const div = document.querySelector("#root");
// const element = React.createElement("h1",{},React.createElement("span",{},"i am span"));
const element = React.createElement("div",{},[React.createElement("h1",{},"My name is Maseeh Ullah Shah"),
    React.createElement("h2",{},"I am learning Web Development at Sheryians Coding School")
]);

ReactDOM.createRoot(div).render(element);