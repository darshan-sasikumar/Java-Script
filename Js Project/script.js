let movies = [];

fetch("movies.json")
    .then(function (response) {
        if (!response.ok) {
            throw new Error("movies.json not found");
        }
        return response.json();
    })
    .then(function (data) {
        movies = data;
        displayMovies(movies);
        addYears();
    })
    .catch(function (error) {
        console.log(error);
    });

function displayMovies(data) {
    let moviesDiv = document.querySelector(".movies");
    moviesDiv.innerHTML = "";
    document.querySelector(".movieCount").innerText = data.length;
    if (data.length === 0) {
        moviesDiv.innerHTML = `
            <div class="movie">
                <h2>No Movies Found</h2>
                <p>Try another movie name.</p>
            </div>
        `;
        return;
    }
    data.forEach(function (movie) {
        let div = document.createElement("div");
        div.className = "movie";
        div.innerHTML = `<img src="${movie.poster}" alt="${movie.title}">
            <h2>
                ${movie.title}
            </h2>
            <p>
                ${movie.year}  ${movie.genre}
            </p>
            <p>
                <i class="fa-solid fa-star"></i>
                ${movie.rating}
            </p>
            <button class="more" onclick="showMovie(${movie.id})">
                More Info
                <i class="fa-solid fa-arrow-right"></i>
            </button>
            `;
        moviesDiv.appendChild(div);
    });
}
document.querySelector(".searchButton").addEventListener("click", function () {
    filterMovies();
});
document.querySelector(".searchInput").addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        filterMovies();
    }
});
document.querySelector(".genre").addEventListener("change", function () {
    filterMovies();
});
document.querySelector(".year").addEventListener("change", function () {
    filterMovies();
});
document.querySelector(".sort").addEventListener("change", function () {
    filterMovies();
});

function filterMovies() {
    let search = document.querySelector(".searchInput").value.toLowerCase().trim();
    let genre = document.querySelector(".genre").value;
    let year = document.querySelector(".year").value;
    let sort = document.querySelector(".sort").value;
    let result = movies.filter(function (movie) {
        let titleMatch = movie.title.toLowerCase().includes(search);
        let genreMatch = genre === "all" || movie.genre === genre;
        let yearMatch = year === "all" || movie.year == year;
        return titleMatch && genreMatch && yearMatch;
    });
    if (sort === "ratingHigh") {
        result.sort(function (a, b) {
            return b.rating - a.rating;
        });
    }
    else if (sort === "ratingLow") {
        result.sort(function (a, b) {
            return a.rating - b.rating;
        });
    }
    else if (sort === "yearNew") {
        result.sort(function (a, b) {
            return b.year - a.year;
        });
    }
    else if (sort === "yearOld") {
        result.sort(function (a, b) {
            return a.year - b.year;
        });
    }
    displayMovies(result);
}

function addYears() {
    let yearSelect = document.querySelector(".year");
    let years = [];
    movies.forEach(function (movie) {
        if (!years.includes(movie.year)) {
            years.push(movie.year);
        }
    });
    years.sort(function (a, b) {
        return b - a;
    });
    years.forEach(function (year) {
        let option = document.createElement("option");
        option.value = year;
        option.innerText = year;
        yearSelect.appendChild(option);
    });
}

function showMovie(id) {
    let movie = movies.find(function (movie) {
        return movie.id === id;
    });
    if (!movie) {
        return;
    }
    document.querySelector(".detailPoster").src = movie.poster;
    document.querySelector(".detailTitle").innerText = movie.title;
    document.querySelector(".detailRating").innerHTML = `<i class="fa-solid fa-star"></i> ${movie.rating}`;
    document.querySelector(".detailYear").innerText = "Year: " + movie.year;
    document.querySelector(".detailGenre").innerText = "Genre: " + movie.genre;
    document.querySelector(".detailDirector").innerText = "Director: " + movie.director;
    document.querySelector(".detailLanguage").innerText = "Language: " + movie.language;
    document.querySelector(".detailDuration").innerText = "Duration: " + movie.duration + " minutes";
    document.querySelector(".detailDescription").innerText = movie.description;
    document.querySelector(".details").style.display = "flex";
}
document.querySelector(".close").addEventListener("click", function () {
    document.querySelector(".details").style.display = "none";
});
document.querySelector(".details").addEventListener("click", function (event) {
    if (event.target === this) {
        this.style.display = "none";
    }
});

function searchMovies() {
    let search = document.querySelector(".searchInput").value;
    if (search === "") {
        alert("Enter a movie name");
        return;
    }
    let apiKey = "AQ.Ab8RN6JK3j8FdvaOnjBVEtW8eLdX1chkgl5Bi7TdBMFxnoZFGQ";
    let searchEngineId = "45872de27b7434db5";
    let url = "https://www.googleapis.com/customsearch/v1?key="+ apiKey+ "&cx=" + searchEngineId+ "&q=" + encodeURIComponent(search + " movie");
    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Google API request failed");
            }
            return response.json();
        })
        .then(function (data) {
            console.log(data.items);
        })
        .catch(function (error) {
            console.log(error);
        });
}