import {HashRouter as Router, Routes, Route} from 'react-router-dom';
import {Hero} from './Pages/Hero';
import { About } from './Pages/About';
import { Layout } from './Layout';
import { Tips } from './Pages/Tips';
import { Resource } from './Pages/Resource';
import { Breathing } from './Pages/Breathing';
function App() {
  
  return(
  
  <Router>
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Hero/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Tips" element={<Tips/>}/>
        <Route path="/Resource" element={<Resource/>}/>
        <Route path="/Breathing" element={<Breathing/>}/>
      </Route>
      
    </Routes>
  </Router>
  );

  
}

export default App
