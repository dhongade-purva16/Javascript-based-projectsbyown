const MovieInput = document.getElementById("MovieInput");
const searchBtn = document.getElementById("searchBtn");
const MovieDisply = document.getElementById("MovieDisply");
const favMovies = document.getElementById("favMovies");
const h2 = document.getElementById("h2");

let favorites = [];
const renderFavorites = () => {
  favMovies.textContent = "";
  for (let i = 0; i < favorites.length; i++) {
    const div = document.createElement("div");
    div.style.height = "500px";
    div.style.width = "500px";
    div.style.borderRadius = "15px";

    const title = document.createElement("h2");
    const rating = document.createElement("p");
    const date = document.createElement("p");
    const image = document.createElement("img");
    const idBox = document.createElement("p");
    image.style.height = "100px";
    image.style.width = "100px";
    image.style.borderRadius = "15px";

    const currentFavMovie = favorites[i];
    const { name, id, premiered } = currentFavMovie;
    title.textContent = name;
    idBox.textContent = id;
    date.textContent = premiered;
    rating.textContent = favorites[i].rating?.average;
    image.src = favorites[i].image?.original;

    div.appendChild(title);
    div.appendChild(idBox);
    div.appendChild(date);
    div.appendChild(rating);
    div.appendChild(image);
    favMovies.append(div);
  }
};

//clear message
const favMessage = () => {
  h2.textContent = "♥️ Added to favorites!";
};

const clearMessage = ()=>{
   h2.textContent="";
};

const renderMovies = (movie) => {
  const div = document.createElement("div");
  const favBtn = document.createElement("button");
  favBtn.textContent = "♥️Add to favorites";
  div.style.height = "500px";
  div.style.width = "500px";
  div.style.borderRadius = "15px";

  const title = document.createElement("h2");
  const rating = document.createElement("p");
  const date = document.createElement("p");
  const image = document.createElement("img");
  const idBox = document.createElement("p");
  image.style.height = "100px";
  image.style.width = "100px";
  image.style.borderRadius = "15px";

  // Destructuring
  const { name, premiered, id } = movie;
  title.textContent = name;
  date.textContent = premiered;
  rating.textContent = movie.rating?.average;
  image.src = movie.image?.original;
  idBox.textContent = id;

  div.appendChild(title);
  div.appendChild(idBox);
  div.appendChild(date);
  div.appendChild(rating);
  div.appendChild(image);
  div.appendChild(favBtn);

  MovieDisply.appendChild(div);

  favBtn.addEventListener("click", function () {
    const idObject = favorites.find((favorite) => favorite.id === movie.id);
    if (idObject) {
      const filterArray = favorites.filter((favorite) => {
        return favorite.id !== movie.id;
      });
      favorites = filterArray;
    } else {
      favorites = [...favorites, movie];
    }
    favMessage();
    setTimeout(clearMessage, 3000);
    saveMovie();
    renderFavorites(movie);
  });
};

//search movie
let data;

const searchMovie = async (movieName) => {
  MovieDisply.textContent = "";
  const url = `https://api.tvmaze.com/search/shows?q=${movieName}`;
  try {
    const response = await fetch(url);
    data = await response.json();
  } catch (error) {
    console.log(error);
    MovieDisply.textContent = "Unable to fetch movies , Plz.. try again later!";
    return;
  }

  for (let i = 0; i < data.length; i++) {
    const movie = data[i].show;
    renderMovies(movie);
  }
};

searchBtn.addEventListener("click", function () {
  searchMovie(MovieInput.value);
});

// save to storage
const saveMovie = () => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

// load movies
const loadMovie = () => {
  const read = localStorage.getItem("favorites");
  favorites = JSON.parse(read);

  renderFavorites();
};

loadMovie();
