import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import {
  BrowserRouter,  // the overall routing provider
  Route,          // a component that stores URL<-->component pairing
  Routes          // a group of routes
} from 'react-router';

import App from './App.jsx';
import Admin from './pages/Admin.jsx';
import ResourceDirectory from './pages/ResourceDirectory.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    {/* BrowserRouter (provider) & Routes (route wrapper) always go in first */}
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<App />} />   {/* each route pairs a URL path with the component meant to show at that path */}
        <Route path="/admin" element={<Admin />} />
        {/* notice how if I go to /admin, the inline page shows WITHOUT being nested inside the layout.
            according to the code above, that's exactly what React & react-router have been told to do!
            just two pages, nothing nested inside each other.
        */}


      </Routes>
    </BrowserRouter>

  </StrictMode>,
);
