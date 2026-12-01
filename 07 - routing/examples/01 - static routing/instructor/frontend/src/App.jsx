import { Outlet } from 'react-router';

import Header from './components/Header';
import PageLayout from './components/layout/PageLayout';

function App() {

  return (
    <PageLayout header={<Header tagline="Find the right resources, right away" />}>
      {/* pretty much exactly like the children prop, but URL-routed once we set up our route table! */}
      {/* nesting an Outlet means that if I have a nested route, it will show *inside* the PageLayout */}
      <Outlet />
    </PageLayout>
  );
}

export default App;
