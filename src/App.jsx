import { BrowserRouter,Route,Routes } from "react-router-dom";
import Login from "./components/login";
import AdminDashboard from "./pages/Admindashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";



function App(){
  return(
    <BrowserRouter>
    <Routes>
      <route path ="/" element={<Login/>}/>
      <Route path="/admin/update/:id" element={
        <ProtectedRoute role="admin"> Admin Dashboard </ProtectedRoute>
      }
      />
      <Route path="/customers/dashboard" element={<ProtectedRoute role="customer">Customer Dashboard</ProtectedRoute>}
      />



      </Routes>
      </BrowserRouter>
  )
}
export default App;
