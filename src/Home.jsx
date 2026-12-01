import React from 'react';
import Nav from './components/Nav';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './components/Footer';

const Home = () => {
  // toast.success(response.data.msg); for toast
  return (
    <>
      <ToastContainer 
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
      />

      <div>
        <Nav/>

        <Footer/>
      </div>
    </>
  )
}

export default Home
