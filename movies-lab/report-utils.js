export const getDirectorLine = movie => `Director:${movie.director.name}`;

export const getShortMovies = movies =>
  movies.filter(movie => 
    movie.duration < 100
  );

export const findByTitle = (movies, title) =>
  movies.filter(movie => movie.title === title)[0];

export const getOscarsLine = movie => `Oscars:${movie?.awards?.oscars??"No Oscars"}`;

export const sortByYear = movies => movies.slice().sort((a, b) => a.year - b.year);

export const markAsWatched = (movies, id) => {
  const movie = movies.map(movie => movie.id === id?{...movie, watched: !movie.watched}:movie);
//   movie.watched = true;
//   return movies;
};

export const renameActor = (movie, index, newName) => {
    return {
    ...movie,
    cast: movie.cast.map((actor, i) =>
      i === index ? { ...actor, name: newName } : actor
    ),
  };
};