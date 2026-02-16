import React from "react";
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes/AppRoutes";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes/>
    </BrowserRouter>

  );
};

export default App;
