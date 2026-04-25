function openMenu () {
    document.body.classList += " menu--open"
} 

function closeMenu () {
    document.body.classList.remove('menu--open')
}

const resultEL = document.querySelector(".movie-list");

async function search() {
    const input = document.getElementById("keywords").value.trim();
    const resultEL = document.getElementById("result");
    const baseUrl = "https://www.omdbapi.com/?apikey=1fca216&s=";
    
    if (!input) {
        resultEL.textContent = "No Movies Found";
        return;
    }

    const url = baseUrl + encodeURIComponent(input);

    document.body.classList.add("loading");
    document.body.classList.remove("home__page");

    try {
        const respone = await fetch(url);
        const data = await response.json();
        const firstSix = data.slice(0, 6);

        resultEL.innerHTML = data.map((movie) => movieHTML(movie)).join("")

        document.body.classList.remove("loading");
        document.body.classList.add("movies");

    } catch (error) {
        document.body.classList.remove("loading");
        resultEL.textContent = "No Movies Found" + error;
    }
}

function movieHTML(user) {
    return `<div class="movie-card">
                <div class="movie-card__container">
                    <img src="${movie.Poster}">
                    <h3 class="movie__title">${movie.title}</h3>
                    <p>${movie.Year}</p>
                    <p>${movie.imdbID}</p>
                    <p>${movie.Type}</p>
                </div>
            </div>`
}




