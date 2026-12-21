import { Link } from 'react-router-dom';

export const AboutPage = () => (
  <div>
    <h1>About</h1>
    <p>
      This is a character catalog built as part of the RS School React course. It uses the Rick and
      Morty API for paginated character data.
    </p>
    <p>
      Author: <strong>Mansur</strong>
    </p>
    <Link to="https://rs.school/courses/react" target="_blank" rel="noreferrer">
      RS School React course
    </Link>
  </div>
);
