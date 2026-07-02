import { Outlet } from 'react-router-dom';
import Footer from './shared/Footer';
import Header from './shared/Header';
import './style/App.css';
const App = () => {
  return (
    <div className="app-container">
    <Header/>
    <Outlet/>
    <Footer/>
  </div>

    );
}

export default App;
