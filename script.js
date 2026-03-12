
document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("themeBtn");

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  const API_KEY = "3aa793ea4a7f10d63faa2f5009068fe1";

  const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

  const IMG_URL = "https://image.tmdb.org/t/p/w500";

  fetch(API_URL)
    .then((res) => res.json())
    .then((data) => showMovies(data.results))
    .catch((err) => console.log(err));

  function showMovies(movies) {
    const container = document.getElementById("movie-container");

    container.innerHTML = "";

    movies.forEach((movie) => {
      const col = document.createElement("div");

      col.className = "col-md-3 mb-4";

      const poster = movie.poster_path
        ? IMG_URL + movie.poster_path
        : "https://via.placeholder.com/500x750?text=No+Image";

      col.innerHTML = `
        <div class="card h-100 shadow">

          <img src="${poster}" class="card-img-top">

          <div class="card-body">

            <h5 class="card-title">${movie.title}</h5>

            <p class="card-text">
              ⭐ Rating: ${movie.vote_average}
            </p>

          </div>

        </div>
      `;

      container.appendChild(col);
    });
  }

  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }

    alert("Message submitted successfully!");

    form.reset();
  });
});
