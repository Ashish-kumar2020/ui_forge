

import { Routes, Route } from "react-router-dom";
import Playground from "../pages/Playground/Playground";


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Playground />} />
    </Routes>
  );
};

export default AppRoutes;