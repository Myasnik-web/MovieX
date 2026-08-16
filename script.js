const API_KEY = "b5ba391e2e805c02ca62e690ee0f1636";

document.addEventListener("DOMContentLoaded", () => {
  const movieId = new URLSearchParams(window.location.search).get("id");

  if (movieId) {
    showMovieDetails(movieId);
    const preContent = document.getElementById('preSearchContent');
    const results = document.getElementById('results');
    const details = document.getElementById('movieDetails');

    if (preContent) preContent.style.display = 'none';
    if (results) results.style.display = 'none';
    if (details) details.style.display = 'block';
  } else {
    fetchMovies("popular", "popularMovies");
    fetchMovies("top_rated", "topRatedMovies");
  }
});

function fetchMovies(type, containerId) {
  fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=${API_KEY}`)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById(containerId);
      container.innerHTML = "";
      data.results.slice(0, 4).forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
          <img src="https://image.tmdb.org/t/p/w300${movie.poster_path}" alt="${movie.title}">
          <h3>${movie.title}</h3>
          <a href="./moviXmanramasn/movie.html?id=${movie.id}">Դիտել մանրամասները</a>
        `;
        container.appendChild(card);
      });
    });
}

function searchMovies() {
  const query = document.getElementById('searchInput').value.trim();
  if (!query) return;

  document.getElementById('preSearchContent').style.display = 'none';
  document.getElementById('loading').style.display = 'block';
  document.getElementById('results').innerHTML = '';

  fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById('loading').style.display = 'none';
      if (!data.results || data.results.length === 0) {
        document.getElementById('results').innerText = 'Ոչ մի արդյունք չի գտնվել։';
        return;
      }

      data.results.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
          <img src="https://image.tmdb.org/t/p/w300${movie.poster_path}" alt="${movie.title}">
          <h3>${movie.title}</h3>
          <a href="./moviXmanramasn/movie.html?id=${movie.id}">Դիտել մանրամասները</a>
        `;
        document.getElementById('results').appendChild(card);
      });
    })
    .catch(() => {
      document.getElementById('loading').style.display = 'none';
      document.getElementById('results').innerText = 'Սխալ առաջացավ։';
    });
}

function showMovieDetails(id) {
  fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=hy`)
    .then(res => res.json())
    .then(movie => {
      const container = document.getElementById("movieDetails");
      container.innerHTML = `
        <div class="movie-info">
          <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
          <h1>${movie.title}</h1>
          <p><strong>Թողարկման տարեթիվ:</strong> ${movie.release_date}</p>
          <p><strong>Վարկանիշ:</strong> ${movie.vote_average} / 10</p>
          <p><strong>Նկարագրություն:</strong> ${movie.overview || 'Նկարագրություն չկա։'}</p>
        </div>
      `;
    })
    .catch(() => {
      document.getElementById("movieDetails").innerText = "Սխալ առաջացավ մանրամասները ստանալու ժամանակ։";
    });
}
