import { useState } from "react";
import { Link } from "react-router-dom";
function StateEg() {
  var [Raj, changeA] = useState(0);
  return (
    <section>
      <h3>Use State Example</h3>
      <h4>Every year Raj age get increased by one:{Raj} </h4>
      <button onClick={() => changeA(Raj+1)}>Change</button>
      <div><Link to="/learn-react">Back to Learning React</Link></div>
    </section>
  );
}
export default StateEg;
