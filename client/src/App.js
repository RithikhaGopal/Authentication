import { BrowserRouter,Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './component/Login';
import Signup from './component/Signup';
import Main from './component/Main';

function PrivateRoute({children}){
  const token = localStorage.getItem('token');
  return token?children:<Navigate to='/login'/>
}
function App() {
  return (
   <BrowserRouter>
   <Routes>
     <Route path="/" element={
        <PrivateRoute>
          <Main/>
        </PrivateRoute>
     }
     />
     <Route path="/login" element={<Login/>}/>
     <Route path="/signup" element={<Signup/>}/>
     <Route path="*" element={<Navigate to='/' replace/>}/>
   </Routes>
   </BrowserRouter>
  );
}

export default App;
