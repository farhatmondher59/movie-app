import React, { useState } from "react";

function Filter({ setFilterTitle, setFilterRating, addMovie }) {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMovie({ ...newMovie, [name]: name === "rating" ? Number(value) : value });
  };

  const handleAddMovie = () => {
    if (newMovie.title && newMovie.description && newMovie.posterURL && newMovie.rating > 0) {
      addMovie(newMovie);
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="filter">
      <h3>Filter Movies</h3>
      <input
        type="text"
        placeholder="Search by title..."
        onChange={(e) => setFilterTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Minimum rating..."
        onChange={(e) => setFilterRating(Number(e.target.value))}
      />

      <h3>Add New Movie</h3>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={newMovie.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={newMovie.description}
        onChange={handleChange}
      />
      <input
        type="text"
        name="posterURL"
        placeholder="Poster URL"
        value={newMovie.posterURL}
        onChange={handleChange}
      />
      <input
        type="number"
        name="rating"
        placeholder="Rating (1-5)"
        value={newMovie.rating}
        onChange={handleChange}
        min="1"
        max="5"
      />
      <button onClick={handleAddMovie}>Add Movie</button>
    </div>
  );
}

export default Filter;
