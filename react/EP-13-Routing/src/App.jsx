import Home from './components/Home';
import Login from './components/Login';
import Product from './components/Product';
import TodoApp from './components/TodoApp';
import SignUp from './components/SignUp';
import ProductDetails from './components/ProductDetails';
import ProductList from './components/ProductList';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router,Routes, Route, Link} from 'react-router-dom';
import NavBar from './components/NavBar';
import NotFound from './NotFound';

function App() {
  let user = "Tamil";
  return (
    <div className="App">
 
      <Router>
      <NavBar />
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/product" element={<Product />} >
          <Route index element={<ProductList />} />
            <Route path="details" element={<ProductDetails />} />
            <Route path="list" element={<ProductList />}  />
          </Route>
          <Route path="/login/:newuser" element={<Login />} />
          <Route path='/todoapp' element={ <TodoApp /> } />
          <Route path='/signup' element={ <SignUp /> } />
          <Route path='*' element={<NotFound /> } /> 
        </Routes>
      </Router>
     
    </div>
  );
}

export default App;