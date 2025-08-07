"use strict"
const numbersOfFilms = +prompt('How many films?','');

let personalMovieDB = {
    count: numbersOfFilms,
    movies: {},
    actors:{},
    genres: [],
    privat: false
};

const nameOfLastFilm = prompt("Last Film?"," ");
const starOfFilm = prompt("Star 1- 5?"," ");

const nameOfLastFilm1 = prompt("Last Film?"," ");
const starOfFilm1 = prompt("Star 1- 5?"," ");

personalMovieDB.movies[nameOfLastFilm] = starOfFilm;
personalMovieDB.movies[nameOfLastFilm1] = starOfFilm1;

console.log(personalMovieDB);