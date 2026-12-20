import { Form, Row, Col, Button } from "react-bootstrap";
import SearchMonster from "./SearchMonster.jsx";
import ChallengerFilter from "./ChallengerFilter.jsx";

function MonsterFilters({
  search,
  onSearchChange,
  challengeRating,
  onChallengeRatingChange,
  onResetFilters,
}) {
  return (
    <Form onSubmit={(e) => e.preventDefault()}>
      <Row className="g-3 align-items-end mb-4">
        <Col xs={12} md={5}>
          <SearchMonster search={search} onSearchChange={onSearchChange} />
        </Col>
        <Col xs={12} md={5}>
          <ChallengerFilter
            challengeRating={challengeRating}
            onChallengeRatingChange={onChallengeRatingChange}
          />
        </Col>
        <Col xs={12} md="auto">
          <Button
            variant="outline-secondary"
            onClick={() => {
              onResetFilters();
            }}
          >
            Reset
          </Button>
        </Col>
      </Row>
    </Form>
  );
}
export default MonsterFilters;
