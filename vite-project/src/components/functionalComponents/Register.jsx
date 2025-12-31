import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

var RegistrationForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDOB] = useState("");
  const [gender, setGender] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const req = await axios.post("http://localhost:3001/register", {
      username: username,
      email: email,
      password: password,
      dob: dob,
      gender: gender,
      mobile: mobile,
      address: address,
    });
    console.log(req);
    console.log(req.data);
    console.log(req.data.isRegister, req.data.Msg);
    const isRegister = req.data.isRegister;
    if (isRegister) {
      alert(req.data.Msg);
      navigate("/login");
    } else {
      alert("Registration Failed");
    }
  };
  return (
    <>
      <h2>MERN FDP Registration Form</h2>
      <div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="uname"> User Name </label>
          <input
            type="text"
            id="uname"
            name="uname"
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />
          <br />
          <label htmlFor="eid">Email ID </label>
          <input
            type="email"
            id="eid"
            name="eid"
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <br />
          <label htmlFor="pwd">Password </label>
          <input
            type="password"
            id="pwd"
            name="pwd"
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <br />
          <label htmlFor="dob"> Date of Birth </label>
          <input
            type="date"
            id="dob"
            name="dob"
            onChange={(e) => setDOB(e.target.value)}
          />
          <br />
          <br />
          <label htmlFor="gender">Gender </label>
          <input
            type="radio"
            id="male"
            name="gender"
            value="Male"
            checked={gender == "Male"}
            onChange={(e) => setGender(e.target.value)}
          />
          Male
          <input
            type="radio"
            id="female"
            name="gender"
            value="Female"
            checked={gender == "Female"}
            onChange={(e) => setGender(e.target.value)}
          />
          Female
          <br />
          <br />
          <label htmlFor="mno">Mobile Number </label>
          <input
            type="number"
            id="mno"
            name="mno"
            onChange={(e) => setMobile(e.target.value)}
          />
          <br />
          <br />
          <label htmlFor="addr">Address </label>
          <textarea
            id="addr"
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>
          <br />
          <br />
          <button>Register</button>
          <button>Cancel</button>
        </form>
      </div>
      <p>
        x If already register, go to <Link to="/log-form">login</Link> page
      </p>
      <hr />
    </>
  );
};
export default RegistrationForm;
