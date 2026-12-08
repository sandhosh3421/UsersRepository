import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import UserDetails from './features/users/UserDetails';

function App() {
  
  return (
    <div className='app-container'>
      <header className="app-header">
        <h1>User Repository</h1>
        <p>Explore and manage user information</p>
      </header>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/users/:id' element={<UserDetails />} />
      </Routes>
    </div>
  )
}

export default App;