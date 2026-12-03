import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import ClothesPage from "./pages/clothesPage";
import ItemDetailsPage from "./pages/itemDetailsPage";
import FavouritesPage from "./pages/favouritesPage";
import ProtectedRoutes from "./protectedRoutes";
import AuthContextProvider from "./contexts/authContext";
import FavouritesContextProvider from "./contexts/favouritesContext";
import './App.css';
import Header from "./components/SiteHeader";

const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <FavouritesContextProvider>
          <Header />
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route element={<ProtectedRoutes />}>
              <Route path="/clothes" element={<ClothesPage />} />
              <Route path="/clothes/:id" element={<ItemDetailsPage />} />
              <Route path="/favourites" element={<FavouritesPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </FavouritesContextProvider>
      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;