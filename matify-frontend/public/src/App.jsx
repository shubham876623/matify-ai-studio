import React from "react";
import Routes from "./Routes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthModalProvider } from "./utils/AuthModalContext";
function App() {
  return (
    <>
      <AuthModalProvider>

      <Routes />
      {/* Toast container needs to be rendered once globally */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        />
        </AuthModalProvider>
    </>
  );
}

export default App;
