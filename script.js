const apiKey = "e2123ca8";
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const moviesContainer = document.getElementById("movies");


searchBtn.addEventListener("click", () => {
    const movieName = searchInput.value.trim();
    if (movieName !== "") {
        searchMovies(movieName);
    }
});


searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

async function searchMovies(movie) {
    moviesContainer.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch(`https://www.omdbapi.com/?s=${movie}&apikey=${apiKey}`);
        const data = await response.json();

        if (data.Response === "True") {
            displayMovies(data.Search);
        } else {
            moviesContainer.innerHTML = `<p>No movies found 😢</p>`;
        }
    } catch (error) {
        moviesContainer.innerHTML = `<p>Error fetching data</p>`;
        console.error(error);
    }
}

function displayMovies(movies) {
    moviesContainer.innerHTML = "";

    movies.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/300x445?text=No+Image'}" />
            <h3>${movie.Title}</h3>
            <p>Year: ${movie.Year}</p>
            <button onclick="getMovieDetails('${movie.imdbID}')">View Details</button>
        `;

        moviesContainer.appendChild(movieCard);
    });
}

async function getMovieDetails(id) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`);
        const data = await response.json();

        alert(
            `🎬 Title: ${data.Title}\n⭐ Rating: ${data.imdbRating}\n📅 Released: ${data.Released}\n🎭 Genre: ${data.Genre}\n📝 Plot: ${data.Plot}`
        );
    } catch (error) {
        alert("Error loading movie details");
    }
}
