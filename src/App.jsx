import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Account from "./pages/Account";
 
import { UserProvider } from "./content/UserContext";

function App(){
  return(
    <Router>
      <UserProvider>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Account" element={<Account />} />
        </Routes>
      </UserProvider>
    </Router>
  )
}

export default App;