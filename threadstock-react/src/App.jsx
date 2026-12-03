import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import ClothesPage from "./pages/clothesPage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import ProtectedRoutes from "./protectedRoutes";
import AuthContextProvider from "./contexts/authContext";
import './App.css';
import Header from "./components/SiteHeader";


const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <Header></Header>


        <Routes>
          <Route path="/" element={< StartPage />} />
          <Route path="/login" element={< LoginPage />} />
          <Route path="/signup" element={< SignupPage />} />
          <Route path="/profile" element={< ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/clothes" element={< ClothesPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;
