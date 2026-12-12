
import React from "react";

import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect
} from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Chat from "./pages/Chat";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function App() {
  return (
    <Router>
      <Switch>

        <Route exact path="/">
          <Redirect to="/signup" />
        </Route>

        <Route
          exact
          path="/signup"
          component={Signup}
        />

        <Route
          exact
          path="/login"
          component={Login}
        />

        <ProtectedRoute
          exact
          path="/chat"
          component={Chat}
        />

      </Switch>
    </Router>
  );
}

export default App;
