import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Effect = () => {
  const [fev, statusFev] = useState(true);
  const [feverStatus, updateFeverStatus] = useState();
  var [Raj, changeA] = useState(0);
  useEffect(() => {
    if (fev) {
        console.log("Yes taking pills")
      updateFeverStatus("Yes, I have Fever");
    } else {
        console.log("I am Fine")
      updateFeverStatus("No, I am Fine");
    }
  },[fev]);
  const updateStatus = () => {
    statusFev(!fev);
  };
  return (
    <>
      <h3>Use Effect Example</h3>
      <h4>Do you have Fever?</h4>
      <h5>{feverStatus}</h5>
      <button onClick={updateStatus}>Update Status</button>
      <h4>Every year Raj age get increased by one:{Raj} </h4>
      <button onClick={() => changeA(Raj+1)}>Change</button>
      <div>
        <Link to="/learn-react">Back to Learning React</Link>
      </div>
    </>
  );
};
export default Effect;
