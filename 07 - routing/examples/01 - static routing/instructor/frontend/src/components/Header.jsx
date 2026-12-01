import { NavLink } from 'react-router';

export default function Header({ tagline }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      
      <div>
        <h1 className="text-xl font-semibold text-sky-600">NAIT Resource Directory</h1>
        <p className="text-sm text-gray-500">
          {tagline ? tagline : 'Find student support services, labs, and campus resources.'}
        </p>
      </div>
    
      {/* <nav> is a built-in HTML element signifying something meant to provide navigation links;
          we don't *need* to use it, but it's good for accessibility, and breadcrumbs
      */}
      <nav className="flex gap-2">

        <NavLink to="/" className="btn btn-sm cursor-pointer btn-ghost text-xs">Home</NavLink>
        <NavLink to="/admin" className="btn btn-sm cursor-pointer btn-ghost text-xs">Admin</NavLink>

      </nav>

    </div>
  );
}
