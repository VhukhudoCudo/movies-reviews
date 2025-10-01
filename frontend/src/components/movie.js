import React, { useState, useEffect } from 'react';
import MovieDataService from '../services/movies-service.js';
import { Link } from 'react-router-dom';
import { Card, Container, Row, Col, Image, Button } from 'react-bootstrap';

const Movie = props => {
  const [movie, setMovie] = useState({
    id: null,
    title: "",
    rated: "",
    plot: "",
    poster: "",
    reviews: []
  });

  const getMovie = id => {
    MovieDataService.get(id)
      .then(response => setMovie(response.data))
      .catch(e => console.log(e));
  };

  useEffect(() => {
    getMovie(props.match.params.id);
  }, [props.match.params.id]);

  const deleteReview = (reviewId, index) => {
    MovieDataService.deleteReview(reviewId, props.user.id)
      .then(() => {
        setMovie(prevState => {
          const updatedReviews = [...prevState.reviews];
          updatedReviews.splice(index, 1);
          return { ...prevState, reviews: updatedReviews };
        });
      })
      .catch(e => console.log(e));
  };

  return (
    <Container className="mt-3">
      <Row>
        <Col md={4}>
          <Image
            src={movie.poster || "https://via.placeholder.com/150x250?text=No+Image"}
            fluid
            loading="lazy"
          />
        </Col>
        <Col md={8}>
          <Card>
            <Card.Header as="h5">{movie.title}</Card.Header>
            <Card.Body>
              <Card.Text>{movie.plot}</Card.Text>
              <Card.Text>Rating: {movie.rated}</Card.Text>

              {props.user && (
                <Link to={`/movies/${props.match.params.id}/review`}>
                  Add Review
                </Link>
              )}
            </Card.Body>
          </Card>

          <h2 className="mt-4">Reviews</h2>
          {movie.reviews.length === 0 && <p>No reviews yet.</p>}

          {movie.reviews.map((review, idx) => (
            <Card key={idx} className="mb-3">
              <Card.Body>
                <h5>{`${review.name} reviewed on ${review.date}`}</h5>
                <p>{review.review}</p>

                {props.user && props.user.id === review.user_id && (
                  <Row>
                    <Col>
                      <Link
                        to={{
                          pathname: `/movies/${props.match.params.id}/review`,
                          state: { currentReview: review }
                        }}
                      >
                        Edit
                      </Link>
                    </Col>
                    <Col>
                      <Button
                        variant="link"
                        onClick={() => deleteReview(review._id, idx)}
                      >
                        Delete
                      </Button>
                    </Col>
                  </Row>
                )}
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default Movie;
