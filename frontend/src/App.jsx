import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from "./pages/Signup.jsx";
import Signin from "./pages/Signin.jsx"
import SendMoney from "./pages/SendMoney.jsx"
import Dashboard from "./pages/Dashboard.jsx";

function App() {

  return (
    <div>
    
    <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<Signup></Signup>}></Route>
      <Route path="/signin" element={<Signin></Signin>}></Route>
      <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
      <Route path="/send" element={<SendMoney></SendMoney>}></Route>
    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
