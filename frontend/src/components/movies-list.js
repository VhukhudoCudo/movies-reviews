import React, { useState, useEffect, useCallback } from 'react';
import MovieDataService from "../services/movies-service.js";
import { Link } from "react-router-dom";
import { Form, Button, Col, Row, Container, Card } from "react-bootstrap";

const MoviesList = () => {
  const [movies, setMovies] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState("");
  const [ratings, setRatings] = useState(["All Ratings"]);
  const [currentPage, setCurrentPage] = useState(0);
  const [entriesPerPage, setEntriesPerPage] = useState(0);
  const [totalMovies, setTotalMovies] = useState(0);
  const [currentSearchMode, setCurrentSearchMode] = useState("");

  const retrieveMovies = useCallback(() => {
    setCurrentSearchMode("");
    MovieDataService.getAll(currentPage)
      .then(response => {
        setMovies(response.data.movies);
        setEntriesPerPage(response.data.entries_per_page);
        setTotalMovies(response.data.total_movies);
      })
      .catch(e => console.log(e));
  }, [currentPage]);

  const retrieveRatings = useCallback(() => {
    MovieDataService.getRatings()
      .then(response => setRatings(["All Ratings"].concat(response.data)))
      .catch(e => console.log(e));
  }, []);

  const find = useCallback((query, by) => {
    MovieDataService.find(query, by, currentPage)
      .then(response => setMovies(response.data.movies))
      .catch(e => console.log(e));
  }, [currentPage]);

  const findByTitle = useCallback(() => {
    setCurrentSearchMode("findByTitle");
    find(searchTitle, "title");
  }, [find, searchTitle]);

  const findByRating = useCallback(() => {
    setCurrentSearchMode("findByRating");
    if (searchRating === "All Ratings") {
      retrieveMovies();
    } else {
      find(searchRating, "rated");
    }
  }, [find, searchRating, retrieveMovies]);

  const retrieveNextPage = useCallback(() => {
    if (currentSearchMode === "findByTitle") findByTitle();
    else if (currentSearchMode === "findByRating") findByRating();
    else retrieveMovies();
  }, [currentSearchMode, findByTitle, findByRating, retrieveMovies]);

  useEffect(() => {
    retrieveMovies();
    retrieveRatings();
  }, [retrieveMovies, retrieveRatings]);

  useEffect(() => {
    retrieveNextPage();
  }, [currentPage, retrieveNextPage]);

  useEffect(() => setCurrentPage(0), [currentSearchMode]);

  const hasNextPage = (currentPage + 1) * entriesPerPage < totalMovies;

  return (
    <Container className="mt-3">
      <Form>
        <Row>
          <Col>
            <Form.Control
              type="text"
              placeholder="Search by title"
              value={searchTitle}
              onChange={e => setSearchTitle(e.target.value)}
            />
            <Button variant="primary" className="mt-2" onClick={findByTitle}>Search</Button>
          </Col>
          <Col>
            <Form.Control
              as="select"
              value={searchRating}
              onChange={e => setSearchRating(e.target.value)}
            >
              {ratings.map((r, idx) => <option key={idx} value={r}>{r}</option>)}
            </Form.Control>
            <Button variant="primary" className="mt-2" onClick={findByRating}>Search</Button>
          </Col>
        </Row>
      </Form>

      <Row className="mt-4">
        {movies.map((movie, idx) => (
          <Col key={idx} className="mb-3">
            <Card style={{ width: '18rem' }}>
              <Card.Img
                src={movie.poster || "https://via.placeholder.com/150x250?text=No+Image"}
              />
              <Card.Body>
                <Card.Title>{movie.title}</Card.Title>
                <Card.Text>Rating: {movie.rated}</Card.Text>
                <Card.Text>{movie.plot}</Card.Text>
                <Link to={`/movies/${movie._id}`}>View Reviews</Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {hasNextPage && (
        <Button variant="link" onClick={() => setCurrentPage(currentPage + 1)}>
          Get Next {entriesPerPage} results
        </Button>
      )}
    </Container>
  );
};

export default MoviesList;
