import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import VerificationMessage from './pages/VerificarionMessage';
import Dashboard from './pages/Dashboard';
import CourseView from './pages/CourseView';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verification" element={<VerificationMessage />} />
         <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/course/:courseId" element={<CourseView />} />
        

        
      </Routes>
    </BrowserRouter>
  );
}
export default App;