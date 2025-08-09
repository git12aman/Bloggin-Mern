// src/App.js
import React, { useContext } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import AllBlogs from "./pages/AllBlogs";
import EditBlog from "./pages/EditBlog";
import CategoryPage from "./pages/CategoryPage";
import AuthFlip from "./pages/AuthFlip"; // NEW combined login/register flip UI

import { AuthContext } from "./context/AuthContext";

// PrivateRoute wrapper
const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
};

/**
 * Wrapper so that AuthFlip knows whether to start on Sign In or Sign Up
 */
const AuthFlipWrapper = () => {
  const location = useLocation();
  const startFlipped = location.pathname === "/register"; // true if /register route
  return <AuthFlip startFlipped={startFlipped} />;
};

function App() {
  return (
    <Router>
      <Header />
      <main className="pt-20">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          {/* Both /login and /register go to AuthFlip */}
          <Route path="/login" element={<AuthFlipWrapper />} />
          <Route path="/register" element={<AuthFlipWrapper />} />
          <Route path="/category/:slug" element={<CategoryPage />} />

          {/* Protected */}
          <Route
            path="/create"
            element={
              <PrivateRoute>
                <CreatePost />
              </PrivateRoute>
            }
          />
          <Route
            path="/all-blogs"
            element={
              <PrivateRoute>
                <AllBlogs />
              </PrivateRoute>
            }
          />
          <Route
            path="/edit-blog"
            element={
              <PrivateRoute>
                <EditBlog />
              </PrivateRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
