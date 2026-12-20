import Form from "react-bootstrap/Form";
const LEVELS = Array.from({ length: 31 }, (_, i) => i);

function ChallengerFilter({ challengeRating, onChallengeRatingChange }) {
  return (
    <Form.Group
      className="d-flex align-items-center gap-2"
      controlId="challengeFilter"
    >
      <Form.Label className="mb-0 text-nowrap">Challenge rating:</Form.Label>
      <Form.Select
        value={challengeRating}
        onChange={(e) => onChallengeRatingChange(e.target.value)}
      >
        <option value="">All</option>
        {LEVELS.map((level) => (
          <option key={level} value={level}>
            {level}
          </option>
        ))}
      </Form.Select>
    </Form.Group>
  );
}

export default ChallengerFilter;
