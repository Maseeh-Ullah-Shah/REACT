import React from "react";

const div = document.querySelector("#root");
const h1 = React.createElement("h1",{},"Hello cohort people.........");
ReactDOM.createRoot(div).render(h1);