const express = require("express");
const router = express.Router();
const axios = require("axios");

// GitHub API Config
const config = {
  headers: {
    "User-Agent": "node.js",
    // Authorization: "token YOUR_GITHUB_TOKEN",
  },
};

// 🔹 Get User Profile + Stars + Languages
router.get("/user/:username", async (req, res) => {
  const { username } = req.params;

  try {
    // Get user profile
    const userRes = await axios.get(
      `https://api.github.com/users/${username}`,
      config
    );

    // Get repos
    const repoRes = await axios.get(
      `https://api.github.com/users/${username}/repos`,
      config
    );

    const repos = repoRes.data;

    // Total stars
    const totalStars = repos.reduce(
      (sum, repo) => sum + repo.stargazers_count,
      0
    );

    // Languages count
    const languages = {};
    repos.forEach((repo) => {
      if (repo.language) {
        languages[repo.language] =
          (languages[repo.language] || 0) + 1;
      }
    });

    res.json({
      username: userRes.data.login,
      name: userRes.data.name,
      avatar: userRes.data.avatar_url,
      bio: userRes.data.bio,
      repos: userRes.data.public_repos,
      followers: userRes.data.followers,
      following: userRes.data.following,
      totalStars: totalStars,
      languages: languages,
    });
  } catch (error) {
    console.log("USER ERROR:", error.message);

    res.status(500).json({
      message: "Error fetching user",
      error: error.message,
    });
  }
});

// 🔹 Get Repositories List
router.get("/repos/:username", async (req, res) => {
  const { username } = req.params;

  try {
    const response = await axios.get(
      `https://api.github.com/users/${username}/repos`,
      config
    );

    const repos = response.data.map((repo) => ({
      name: repo.name,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      url: repo.html_url,
    }));

    res.json(repos);
  } catch (error) {
    console.log("REPO ERROR:", error.message);

    res.status(500).json({
      message: "Error fetching repos",
      error: error.message,
    });
  }
});

// 🔹 Analytics Route
router.get("/analytics/:username", async (req, res) => {
  const { username } = req.params;

  try {
    const response = await axios.get(
      `https://api.github.com/users/${username}/repos`,
      config
    );

    const repos = response.data;

    const totalRepos = repos.length;

    const totalStars = repos.reduce(
      (sum, repo) => sum + repo.stargazers_count,
      0
    );

    const languages = {};
    repos.forEach((repo) => {
      if (repo.language) {
        languages[repo.language] =
          (languages[repo.language] || 0) + 1;
      }
    });

    res.json({
      totalRepos,
      totalStars,
      languages,
      repos,
    });
  } catch (error) {
    console.log("ANALYTICS ERROR:", error.message);

    res.status(500).json({
      message: "Error fetching analytics",
      error: error.message,
    });
  }
});

module.exports = router;