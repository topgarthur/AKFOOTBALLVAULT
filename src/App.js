import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styling/layout.css';
import './styling/home.css';
import './styling/auth.css';

import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Mpesapayment from './components/Mpesapayment';
import CategoryProducts from './components/CategoryProducts';
import About from './components/About';
import SupportPage from './components/SupportPage';
import LegalPage from './components/LegalPage';
import Chatbot from './components/Chatbot';

import {
  BrowserRouter,
  Route,
  Routes,
  useLocation
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

function AppContent() {

  const location = useLocation();

  // Hide footer on signup and signin pages
  const hideFooter =
    location.pathname === "/signup" ||
    location.pathname === "/signin";

  return (
    <div className="App">

      <Navbar />

      <main className="container-fluid px-0">

        <Routes>

          <Route
            path='/'
            element={<Getproduct />}
          />

          <Route
            path='/jerseys'
            element={
              <CategoryProducts
                categoryKey="jersey"
                title="Jerseys"
              />
            }
          />

          <Route
            path='/boots'
            element={
              <CategoryProducts
                categoryKey="boots"
                title="Boots"
              />
            }
          />

          <Route
            path='/balls'
            element={
              <CategoryProducts
                categoryKey="balls"
                title="Balls"
              />
            }
          />

          <Route
            path='/gloves'
            element={
              <CategoryProducts
                categoryKey="goalkeeper"
                title="Goalkeeper Gloves"
              />
            }
          />

          <Route
            path='/about'
            element={<About />}
          />

          <Route
            path='/support/:topic'
            element={<SupportPage />}
          />

          <Route
            path='/legal/:docType'
            element={<LegalPage />}
          />

          <Route
            path='/signup'
            element={<Signup />}
          />

          <Route
            path='/signin'
            element={<Signin />}
          />

          <Route
            path='/addproduct'
            element={<Addproduct />}
          />

          <Route
            path='/makepayment'
            element={<Mpesapayment />}
          />

        </Routes>

      </main>

      <Chatbot />

      {/* Footer hidden on signup/signin */}
      {!hideFooter && <Footer />}

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;