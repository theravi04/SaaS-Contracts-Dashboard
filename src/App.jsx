import { useContext } from "react"
import { Route, Routes, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from './pages/Dashboard'
import ContractDetail from './pages/ContractDetail'
import { AuthContext } from './contexts/AuthContext'

function PrivateRoute({ children }){
  const {token} = useContext(AuthContext)
  return token ? children : <Navigate to="/login"/>
}

function App() {

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
      <Route path="/login" element={<Login />}/>
      <Route path="/dashboard" element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      }/>
      <Route path="/contracts/:id" element={
        <PrivateRoute>
          <ContractDetail />
        </PrivateRoute>
      }/>
      {/* <Route path="*" element={<div className="p-8">404</div>} /> */}
    </Routes>
  )
}

export default App
