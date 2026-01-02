const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("p", {}, props.description),
  ])
}
const App = () => {
  return React.createElement(
    "div",
    {},
    [
      React.createElement("h1", {}, "Padre Gino's"),
      React.createElement(Pizza, {
        name: "Pepperoni Pizza",
        description: "dope pizza"
      }),
      React.createElement(Pizza, {
        name: "Americano",
        description: "french fries and hot dogs"
      }),
      React.createElement(Pizza, {
        name: "Hawiian",
        description: "Pineapple and ham"
      }),
    ]
  )
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
