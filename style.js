

function openMenu() {
    document.body.classList.add("menu--open");
}

function closeMenu() {
    document.body.classList.remove("menu--open");
}

const inputField = document.getElementById('keywords');
const button = document.querySelector('.input__btn');

inputField.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission if in a form
        button.click(); // Trigger the button click
    }
});

button.addEventListener('click', () => {
    document.getElementById("filter").value = 'Sort';
});

async function search() {
    console.log("SEARCH FUNCTION RAN");

    const input = document.getElementById("keywords").value.trim();
    const resultEL = document.querySelector(".movie-list");
    const baseUrl = "https://www.omdbapi.com/?apikey=1fca216&s=";
    const url = baseUrl + encodeURIComponent(input);

    document.querySelector(".home__page").style.display = "none";
    document.querySelector(".movies__page").style.display = "none";
    document.querySelector(".loading__page").style.display = "flex";


    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!data.Search) {
            resultEL.textContent = "No Movies Found";
            setTimeout(() => {
                document.querySelector(".loading__page").style.display = "none";
            }, 1000);
            setTimeout(() => {
                document.querySelector(".home__page").style.display = "flex";
            }, 1000)
            return;
        }

       firstSix = data.Search.slice(0, 6);

        resultEL.innerHTML = firstSix
            .map(movie => movieHTML(movie))
            .join("");

        setTimeout(() => {
                document.querySelector(".loading__page").style.display = "none";
            }, 1000)
        setTimeout(() => {
            document.querySelector(".movies__page").style.display = "block";
        }, 1000)

    } 
    
    catch (error) {
        document.querySelector(".loading__page").style.display = "none";
        resultEL.textContent = "No Movies Found: " + error;
    }
}

function movieHTML(movie) {
    return `
        <div class="movie-card">
            <div class="movie-card__container click">
                <img src="${movie.Poster}">
                <h3 class="movie__title">${movie.Title}</h3>
                <p><b>Year:</b> ${movie.Year}</p>
                <p><b>imbID:</b> ${movie.imdbID}</p>
                <p><b>Type:</b> ${movie.Type}</p>
            </div>
        </div>
    `;
}

let firstSix = [];

function filterMovies() {
    const field = document.getElementById("filter").value;
    const resultEL = document.querySelector(".movie-list");

    document.querySelector(".loading__page").style.display = "flex";
    document.querySelector(".movies__page").style.display = "none";

    if (field === 'Title') {
        firstSix.sort((a,b) => a.Title.localeCompare(b.Title));
    }
    else if (field === 'Year') {
        firstSix.sort((a,b) => Number(a.Year) - Number(b.Year));
    }
    else if (field === 'Type') {
        firstSix.sort((a,b) => a.Type.localeCompare(b.Type))
    }

    resultEL.innerHTML = firstSix.map(movie => movieHTML(movie)).join("");

    setTimeout(() => {
        document.querySelector(".loading__page").style.display = "none";
    }, 1000)
    setTimeout(() => {
        document.querySelector(".movies__page").style.display = "block";
    }, 1000)

}






