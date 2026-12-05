// Making a simple heading component

// const heading = React.createElement("h1", {id: "heading", className: "heading"}, "Hello World from React");
// console.log(heading); // object, not html element
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

// Making nested elements

/**
 * <div id="parent">
 *   <div id="child">
 *     <h1>I am h1 tag in child</h1>
 *   </div>
 * </div>
 */

const parent = React.createElement(
    "div", 
    {id: "parent"}, 
    React.createElement(
        "div", {id: "child"}, 
        React.createElement("h1", {}, "I am h1 tag in child")
    )
);
console.log(parent); // object, not html element

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent); // renders the parent object in the root div


/**
 * <div id="parent">
 *   <div id="child">
 *     <h1>I am h1 tag in child</h1>
 *     <h2>I am h2 tag in child</h2>
 *   </div>
 * </div>
 */

const parent2 = React.createElement(
    "div", 
    {id: "parent2"}, 
    React.createElement(
        "div", {id: "child"}, 
        React.createElement("h1", {}, "I am h1 tag in child"),
        React.createElement("h2", {}, "I am h2 tag in child")
    )
);
console.log(parent); // object, not html element

const root2 = ReactDOM.createRoot(document.getElementById("root2"));
root2.render(parent2); // renders the parent2 object in the root2 div