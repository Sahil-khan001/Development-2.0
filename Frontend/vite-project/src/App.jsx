import {Routes , Route} from "react-router";
import HomePage from './pages/Homepage';
import Login from './pages/login';
import SignUp from './pages/signup';

function App(){
  return (
    <>
    <Routes>
      <Route path="/" element = {<HomePage></HomePage>}></Route>
      <Route path="/login" element = {<Login></Login>}></Route>
      <Route path="/signUp" element = {<SignUp></SignUp>}></Route>
    </Routes>
    </>
  )
}

export default App;