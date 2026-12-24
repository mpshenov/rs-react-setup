import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div>
      <h2>Page Not Found 404</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/characters">Back to characters</Link>
    </div>
  );
};
