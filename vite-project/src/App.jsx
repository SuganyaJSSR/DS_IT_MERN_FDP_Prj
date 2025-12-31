import Navbar1 from "./components/Hooks/NavBar";
import RegistrationForm from "./components/functionalComponents/Register";
import { BrowserRouter, Routes,Route } from "react-router-dom";
import Login from "./components/functionalComponents/Login";
import ContactUs from "./components/functionalComponents/Contact";
import AboutFDP from "./components/functionalComponents/About";
import Home from "./components/functionalComponents/Home";
import LearnReact from "./components/functionalComponents/Learn";
import Effect from "./components/Hooks/Effect";
import StateEg from "./components/Hooks/State";
import Ref from "./components/Hooks/Ref";
import EffectWithAPI from "./components/Hooks/EffectWithAPI";
function App() {
  return (
      <div>
        <BrowserRouter>
          <Navbar1 />
          <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/register" element={<RegistrationForm/>}></Route>
            <Route path="/about" element={<AboutFDP/>}></Route>
            <Route path="/learn-react" element={<LearnReact/>}></Route>
            <Route path="/contact-us" element={<ContactUs/>}></Route>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/state" element={<StateEg/>}></Route>
            <Route path="/effect" element={<Effect/>}></Route>
            <Route path="/ref" element={<Ref/>}></Route>
            <Route path="/effect-api" element={<EffectWithAPI/>}></Route>
          </Routes>
        </BrowserRouter>
      </div>
    );
}
export default App;
