import { useState, createContext } from "react";
import { login, signup } from "../api/threadstock-api";
import { queryClient } from "../queryClient";

export const AuthContext = createContext(null); //eslint-disable-line

const AuthContextProvider = (props) => {
  const existingToken = localStorage.getItem("token");
  const existingUser = localStorage.getItem("username") || "";
  const [isAuthenticated, setIsAuthenticated] = useState(!!existingToken);
  const [authToken, setAuthToken] = useState(existingToken); //eslint-disable-line
  const [userName, setUserName] = useState(existingUser);

  //Function to put JWT token in local storage.
  const setToken = (data) => {
    localStorage.setItem("token", data);
    setAuthToken(data);
  }

  const authenticate = async (username, password) => {
    const result = await login(username, password);
    if (result.token) {
      setToken(result.token)
      localStorage.setItem("username", username);
      setIsAuthenticated(true);
      setUserName(username);
    }
    return result;
  };

  const register = async (username, password) => {
    return signup(username, password);
  };

  const signout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    queryClient.clear(); // so the next user can't see cached data
    setAuthToken(null);
    setIsAuthenticated(false);
    setUserName("");
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        authenticate,
        register,
        signout,
        userName
      }}
    >
      {props.children} {/* eslint-disable-line */}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
