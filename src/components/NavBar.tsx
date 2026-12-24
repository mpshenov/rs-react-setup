import { NavLink } from 'react-router-dom';

export const NavBar = () => {
  return (
    <nav>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/characters">Characters</NavLink>
    </nav>
  );
};
