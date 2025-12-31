import { Link } from "react-router-dom";
import ClassComp from "../classComponents/classComp";
import FuncComp from "./FuncComp";

var LearnReact = () => {
  return (
    <>
      <h1>Learn React Concepts</h1>
      <ClassComp />
      <FuncComp />
      <h3>Hooks</h3>
      <p>
        Hooks are special functions in React that allow functional components to
        use state, lifecycle features, and other React capabilities without
        writing class components. They were introduced in React 16.8.
      </p>
      <h4>Commonly Used Hooks</h4>
      <ol>
        <Link to="/state">
          <li>Use State</li>
        </Link>
        <Link to="/effect">
          <li>Use Effect</li>
        </Link>
         <Link to="/ref">
          <li>Use Reference</li>
        </Link>
        <Link to="/effect-api">
        <li>Use Effect API</li></Link>
      </ol>
    </>
  );
};
export default LearnReact;
