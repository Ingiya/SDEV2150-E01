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

        <Route path="/" element={<App />}>   {/* each route pairs a URL path with the component meant to show at that path */}
          {/* When we're nesting routes, mind your leading slashes!
          
              If I nested "/admin" inside here, that means an absolute route from the URL root
              If I don't have a leading slash ("admin"), that nests the URL path behind whatever our current one is (atm, "/")
          */}
          <Route index element={<ResourceDirectory />} />
          <Route path="admin" element={<Admin />} />
          {/* This Route is now nested inside the route to <App />, and App is configured to render an Outlet, i.e.
          whatever route is nested inside it, which is why we now see Admin Page contents show up inside the layout as opposed to just the naked text */}
        </Route>



      </Routes>
    </BrowserRouter>

  </StrictMode>,
);
