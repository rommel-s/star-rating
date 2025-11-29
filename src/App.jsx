import { useState } from "react";
import "./App.css";

import StarRating from "./components/star-rating.jsx";

function App() {
  return <StarRating numberOfStars={5} />;
}

export default App;
