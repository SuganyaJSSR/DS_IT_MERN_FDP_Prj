import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link><br/><br/>
      <Link to="/about">About FDP</Link><br/><br/>
      <Link to="/login">Login</Link><br/><br/>
      <Link to="/learn-react">Learning React</Link><br/><br/>
      <Link to="/contact-us">Contact Us</Link><br/><br/>
      <hr />
    </nav>
  );
};
export default Navbar;
