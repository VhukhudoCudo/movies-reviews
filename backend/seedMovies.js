// backend/seedMovies.js
import { MongoClient } from "mongodb";

// MongoDB connection info
const uri = process.env.MOVIEREVIEWS_DB_URI || "mongodb://127.0.0.1:27017";
const dbName = process.env.MOVIEREVIEWS_NS || "sample_mflix";

const movies = [
  {
    title: "Inception",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51nbVEuw1HL._AC_.jpg",
    plot: "A thief who steals corporate secrets through dream-sharing technology."
  },
  {
    title: "The Dark Knight",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51K8ouYrHeL._AC_.jpg",
    plot: "Batman faces the Joker, a criminal mastermind."
  },
  {
    title: "Interstellar",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg",
    plot: "A team of explorers travel through a wormhole in space."
  },
  // … add 27 more unique movies with poster URLs
  {
    title: "The Matrix",
    rated: "R",
    poster: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg",
    plot: "A computer hacker learns about the true nature of reality."
  },
  {
    title: "Forrest Gump",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/61Nf9F3EN3L._AC_SY679_.jpg",
    plot: "The life story of a simple man with extraordinary experiences."
  },
  {
    title: "Gladiator",
    rated: "R",
    poster: "https://m.media-amazon.com/images/I/51A9cEr8HfL._AC_.jpg",
    plot: "A former Roman General seeks revenge after being betrayed."
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51Qvs9i5a%2BL._AC_.jpg",
    plot: "A hobbit sets out on a journey to destroy the One Ring."
  },
  {
    title: "The Lord of the Rings: The Two Towers",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51Q9kYMBqUL._AC_.jpg",
    plot: "The fellowship continues their journey as darkness spreads."
  },
  {
    title: "The Lord of the Rings: The Return of the King",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51Q9tqRBGfL._AC_.jpg",
    plot: "The final battle for Middle-earth begins."
  },
  {
    title: "Titanic",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51rGG0s6cRL._AC_.jpg",
    plot: "A love story unfolds on the doomed RMS Titanic."
  },
  {
    title: "Jurassic Park",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51o5dnjk07L._AC_.jpg",
    plot: "Dinosaurs are brought back to life in a theme park."
  },
  {
    title: "Avatar",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/41kTVLeW1CL._AC_.jpg",
    plot: "Humans attempt to colonize Pandora."
  },
  {
    title: "Avengers: Endgame",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg",
    plot: "The Avengers try to reverse the damage caused by Thanos."
  },
  {
    title: "Iron Man",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51pAf4c1rLL._AC_.jpg",
    plot: "A billionaire builds a high-tech suit to fight evil."
  },
  {
    title: "The Avengers",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51vkXQQdXlL._AC_.jpg",
    plot: "Superheroes team up to stop Loki from conquering Earth."
  },
  {
    title: "Black Panther",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/81y9o3aGmRL._AC_SY679_.jpg",
    plot: "T'Challa becomes the king of Wakanda."
  },
  {
    title: "Guardians of the Galaxy",
    rated: "PG-13",
    poster: "https://m.media-amazon.com/images/I/51pZsXVr36L._AC_.jpg",
    plot: "A group of intergalactic criminals must save the universe."
  },
  {
    title: "Star Wars: A New Hope",
    rated: "PG",
    poster: "https://m.media-amazon.com/images/I/51c6gh3z0DL._AC_.jpg",
    plot: "Luke Skywalker begins his journey to become a Jedi."
  },
  {
    title: "Star Wars: The Empire Strikes Back",
    rated: "PG",
    poster: "https://m.media-amazon.com/images/I/51PpM+1k9aL._AC_.jpg",
    plot: "The rebels face setbacks as the Empire strikes back."
  },
  {
    title: "Star Wars: Return of the Jedi",
    rated: "PG",
    poster: "https://m.media-amazon.com/images/I/51wM7P7sF3L._AC_.jpg",
    plot: "The final confrontation with the Empire."
  },
  {
    title: "The Godfather",
    rated: "R",
    poster: "https://m.media-amazon.com/images/I/51rGG4nQ7-L._AC_.jpg",
    plot: "The aging patriarch of an organized crime dynasty transfers control to his son."
  },
  {
    title: "The Godfather: Part II",
    rated: "R",
    poster: "https://m.media-amazon.com/images/I/51Tb4+FtbaL._AC_.jpg",
    plot: "The early life and career of Vito Corleone."
  },
  {
    title: "Pulp Fiction",
    rated: "R",
    poster: "https://m.media-amazon.com/images/I/51uwQPwNMTL._AC_.jpg",
    plot: "The lives of two hitmen intertwine in a series of stories."
  },
  {
    title: "Fight Club",
    rated: "R",
    poster: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
    plot: "An insomniac and a soap salesman form an underground fight club."
  },
  {
    title: "The Shawshank Redemption",
    rated: "R",
    poster: "https://m.media-amazon.com/images/I/51NiGlapXlL._AC_.jpg",
    plot: "Two imprisoned men bond over a number of years."
  },
  {
    title: "The Lion King",
    rated: "G",
    poster: "https://m.media-amazon.com/images/I/51m9s+MGZtL._AC_.jpg",
    plot: "A young lion prince flees his kingdom only to learn the true meaning of responsibility."
  },
  {
    title: "Frozen",
    rated: "PG",
    poster: "https://m.media-amazon.com/images/I/51iZVHK1ZjL._AC_.jpg",
    plot: "A princess sets out to find her sister and discovers her powers."
  },
  {
    title: "Toy Story",
    rated: "G",
    poster: "https://m.media-amazon.com/images/I/51kL0iEJ0DL._AC_.jpg",
    plot: "Toys come to life when humans aren't around."
  },
  {
    title: "Finding Nemo",
    rated: "G",
    poster: "https://m.media-amazon.com/images/I/51kOe1sXq+L._AC_.jpg",
    plot: "A clownfish searches for his missing son."
  },
  {
    title: "Moana",
    rated: "PG",
    poster: "https://m.media-amazon.com/images/I/51Zg+CQZKgL._AC_.jpg",
    plot: "A young girl sails out to save her island."
  }
];

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection("movies");

    // Clear existing movies
    await collection.deleteMany({});
    console.log("Existing movies removed.");

    // Insert new movies
    await collection.insertMany(movies);
    console.log(`Inserted ${movies.length} movies successfully!`);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seed();
