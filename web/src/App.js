import logo from './logo.svg';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import {WebRouter, AdminRouter} from "./router" 


function App() {
  return (
    <BrowserRouter>
     <WebRouter></WebRouter>
     <AdminRouter></AdminRouter>
    </BrowserRouter>
  );
}

export default App;
