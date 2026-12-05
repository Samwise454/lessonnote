// App.jsx
    import React from 'react';
    import { Routes, Route } from 'react-router-dom';
    import Protectedroutes from './routes/Protectedroutes';
    import { ToastContainer } from 'react-toastify';

    import Nav from './components/Nav';
    import Footer from './components/Footer';
    import Home from './Home';
    import About from './About';
    import Login from './pages/Login';
    import Signup from './pages/Signup';
    import Contact from './Contact';

    import Dashboard from './pages/admin/Dashboard';

    // protect this route later
    import Lessons from './pages/Lessons';
    import Viewlesson from './pages/Viewlesson';


    function App() {
      return (
        <>
          <Routes>
            {/* Public Routes (Anyone can see these) */}
            <Route path="/nav" element={<Nav />} />
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/lessons" element={<Lessons />} />
            <Route path="/viewlessons" element={<Viewlesson />} />

            {/* 1. SHARED Protected Routes (Any logged-in role can access) */}
            <Route element={<Protectedroutes allowedRoles={['client', 'admin']} />}>
              {/* <Route path="/Wash" element={<Wash />} /> */}
            </Route>

            {/* 2. ADMIN ONLY Routes */}
            <Route element={<Protectedroutes allowedRoles={['admin']} />}>
                <Route path="/admindash" element={<Dashboard />}>
                  {/* <Route index element={<Clientprofile />}/>
                  <Route path="Tracking" element={<Tracking />}/> */}
                </Route>
            </Route>
          </Routes>
        </>
      );
    }

    export default App;