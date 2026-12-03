// аватар з ініціалами, посада, мови, досвід
import { api } from '../api/api';
import { useFetch } from '../hooks/useFetch';
import { getLanguageName } from '../utils/format';
import Avatar from '../components/common/Avatar';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

function TeamPage() {
  const { data: team, loading, error } = useFetch(api.getTeam);

  return (
    <div>
      <h1>Наша команда</h1>
      <p className="page-lead">Люди, які перекладають і перевіряють ваші документи.</p>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      <div className="team-grid">
        {team?.map((person) => (
          <article key={person.id} className="team-card">
            <Avatar name={person.name} size="large" />
            <h3>{person.name}</h3>
            <p className="team-card__role">{person.role}</p>
            <p className="team-card__about">{person.about}</p>
            <p className="team-card__meta">
              {person.languages.map(getLanguageName).join(', ')} · досвід {person.experience} р.
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default TeamPage;
