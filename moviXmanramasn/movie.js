document.addEventListener("DOMContentLoaded", () => {
  const API_KEY = "b5ba391e2e805c02ca62e690ee0f1636";
  const urlParams = new URLSearchParams(window.location.search);
  const movieId = urlParams.get("id");

  const container = document.getElementById("movieDetails");

  if (!movieId) {
    container.innerText = "Ֆիլմը գտնվել չհաջողվեց։";
    return;
  }

  fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=hy`)
    .then(res => res.json())
    .then(movie => {
      container.innerHTML = `
      <h2 class="movie-title">${movie.title}</h2>
      <div class="poster-trailer-wrapper">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" class="poster" />
        <div class="trailer-wrapper">
          <div class="movie-info-row">
            <p><strong>Վարկանիշ:</strong> ${movie.vote_average} ⭐</p>
            <p><strong>Տարեթիվ:</strong> ${movie.release_date}</p>
          </div>
          <div id="trailer" class="trailer"><p>Բեռնվում...</p></div>
        </div>
      </div>
      <p class="movie-overview">${movie.overview}</p>
      <h3 class="section-title">Խաղացողների կազմ</h3>
      <div id="cast" class="cast"></div>
    `;
    

      fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`)
        .then(res => res.json())
        .then(videoData => {
          const trailerDiv = document.getElementById("trailer");
          const trailer = videoData.results.find(video => video.site === "YouTube" && video.type === "Trailer");

          if (trailer) {
            trailerDiv.innerHTML = `
              <h3>Թրիլեռ</h3>
              <iframe
                src="https://www.youtube.com/embed/${trailer.key}"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            `;
          } else {
            trailerDiv.innerHTML = "<p>Թրիլեռ չի գտնվել։</p>";
          }
        });


      fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}&language=hy`)
        .then(res => res.json())
        .then(credits => {
          const castDiv = document.getElementById("cast");
          credits.cast.slice(0, 10).forEach(actor => {
            const actorImg = actor.profile_path
              ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
              : "https://via.placeholder.com/100x150?text=No+Image";

            const actorElement = document.createElement("div");
            actorElement.className = "actor-card";
            actorElement.innerHTML = `
              <img src="${actorImg}" alt="${actor.name}" />
              <p>${actor.name}</p>
            `;
            castDiv.appendChild(actorElement);
          });
        });
    })
    .catch(() => {
      container.innerText = "Տվյալները բեռնել չհաջողվեց։";
    });
});
