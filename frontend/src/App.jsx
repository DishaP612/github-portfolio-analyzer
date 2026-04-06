import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);

  const fetchGithub = async () => {
    const userRes = await fetch(
      `http://localhost:5000/api/github/user/${username}`
    );
    const userData = await userRes.json();

    const repoRes = await fetch(
      `http://localhost:5000/api/github/repos/${username}`
    );
    const repoData = await repoRes.json();

    setUser(userData);
    setRepos(repoData);
  };

  return (
    <div className="container">
      <h1 className="title">GitHub Portfolio Analyzer</h1>

      <div className="searchBox">
        <input
          type="text"
          placeholder="Enter GitHub Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={fetchGithub}>Analyze</button>
      </div>

      {user && (
        <div className="profileCard">
          <img src={user.avatar} alt="avatar" />
          <h2>{user.name}</h2>
          <p>{user.bio}</p>

          <div className="stats">
            <div className="statBox">
              <h3>{user.repos}</h3>
              <p>Repos</p>
            </div>
            <div className="statBox">
              <h3>{user.followers}</h3>
              <p>Followers</p>
            </div>
            <div className="statBox">
              <h3>{user.following}</h3>
              <p>Following</p>
            </div>
            <div className="statBox">
              <h3>{user.totalStars}</h3>
              <p>Stars</p>
            </div>
          </div>

          <h3>Languages Used</h3>
          <div className="languages">
            {Object.entries(user.languages).map(([lang, count]) => (
              <span key={lang} className="langBadge">
                {lang} ({count})
              </span>
            ))}
          </div>
        </div>
      )}

      {repos.length > 0 && (
        <div className="repoSection">
          <h2>Repositories</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Stars</th>
                <th>Forks</th>
                <th>Language</th>
              </tr>
            </thead>
            <tbody>
              {repos.map((repo, index) => (
                <tr key={index}>
                  <td>
                    <a href={repo.url} target="_blank">
                      {repo.name}
                    </a>
                  </td>
                  <td>{repo.stars}</td>
                  <td>{repo.forks}</td>
                  <td>{repo.language}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;