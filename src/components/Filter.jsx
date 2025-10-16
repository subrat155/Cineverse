export function filterData(searchQuery, movies) {
  if (!searchQuery || !searchQuery.trim()) {
    // If no query provided, return original list
    return movies;
  }

  const filtered = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  console.log(filtered);
  return filtered;
}
