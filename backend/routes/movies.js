import express from "express";
import { MongoClient, ObjectId } from "mongodb";
const router = express.Router();

const uri = process.env.MOVIEREVIEWS_DB_URI || "mongodb://127.0.0.1:27017";
const dbName = process.env.MOVIEREVIEWS_NS || "sample_mflix";
const entriesPerPage = 15;

let db, moviesCollection;

MongoClient.connect(uri)
  .then(client => {
    db = client.db(dbName);
    moviesCollection = db.collection("movies");
    console.log("Connected to MongoDB for movies");
  })
  .catch(err => console.error(err));

// GET /movies?page=0
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 0;

    const movies = await moviesCollection
      .find({})
      .sort({ _id: 1 }) // ✅ Consistent ordering for pagination
      .skip(page * entriesPerPage)
      .limit(entriesPerPage)
      .toArray();

    const totalCount = await moviesCollection.countDocuments();

    res.json({
      movies,
      page,
      entries_per_page: entriesPerPage,
      total_movies: totalCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching movies" });
  }
});

// GET /movies/id/:id
router.get("/id/:id", async (req, res) => {
  try {
    const movie = await moviesCollection.findOne({ _id: ObjectId(req.params.id) });
    res.json(movie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching movie" });
  }
});

export default router;
