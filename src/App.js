import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Page1 from './components/Page1/Page1';
import Page2 from './components/Page2/Page2';
import Page3 from './components/Page3/Page3/Page3';
import Specification from './components/Page3/Specifications/specification';
import Musician from './components/Page3/Musician/musician';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/brand/:brandId" element={<Page2 />} />
        <Route path='/brand/:brandId/model/:modelId' element={<Page3></Page3>}/>

      </Routes>
    </Router>
  );
}

export default App;
