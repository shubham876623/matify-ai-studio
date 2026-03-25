// import React from "react";
// import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
// import ScrollToTop from "components/ScrollToTop";
// import ErrorBoundary from "components/ErrorBoundary";
// import NotFound from "pages/NotFound";

// import Favourites from "pages/liked/Favourites";
// import Login from "pages/logins/Login";
// import Signup from "pages/logins/Signup";
// import Explore from "pages/HomePages/Explore";


// const Routes = () => {
//   return (
//     <BrowserRouter>
//       <ErrorBoundary>
//         <ScrollToTop />
//         <RouterRoutes>
//           {/* Define your route here */}
//             <Route path="/" element={<Explore />} />
//           <Route path="/favourites" element={<Favourites />} />
//           <Route path="/login" element={<Login />} />
//            <Route path="/signup" element={<Signup />} />

//         </RouterRoutes>
//       </ErrorBoundary>
//     </BrowserRouter>
//   );
// };

// export default Routes;


import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from 'common/Layout';
import NotFound from './pages/NotFound'; // Assuming you have a NotFound component
import ScrollToTop from 'components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary'; // Assuming you have an ErrorBoundary component
import Explore from './pages/HomePages/Explore';
import Create from 'pages/Create/Create';
import Edit from 'pages/edit/Edit'
import Favourites from 'pages/liked/Favourites';
import Support from 'pages/Support/Support';
import Billing from 'pages/billing/Billing';
import ShotsInnerPage from 'pages/Shots/ShotsInnerPage';
import ReelsInnerPages from 'pages/reels/ReelsInnerPages';
import VFXInnerpages from 'pages/vfx/VFXInnerpages';
import Contact from 'pages/contactDetails/Contact';
import Login from 'pages/logins/Login';

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <ScrollToTop />
        <Layout>
          <Routes>
            {/* Routes that will be wrapped by the Layout */}
            <Route path="/" element={<Explore />} />
            <Route path="/create" element={<Create />} />
            <Route path="/edit" element={<Edit />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/support" element={<Support />} />
            <Route path="/pricing" element={<Billing />} />
            <Route path="/shots" element={<ShotsInnerPage />} />
            <Route path="/reels" element={<ReelsInnerPages />} />
            <Route path="/vfx" element={<VFXInnerpages />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />

            {/* <Route path="/generate" element={<Generate />} />
            <Route path="/edit" element={<Edit />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/support" element={<HelpAndSupport />} /> */}

            {/* You can also add routes for login and signup here if they should use the main layout */}
            {/* For example:
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            */}

            {/* Catch-all route for 404 Not Found pages */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </ErrorBoundary>
    </Router>
  );
}

export default App;