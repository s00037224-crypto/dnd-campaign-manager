import Form from "react-bootstrap/Form";

function SearchMonster({ search, onSearchChange }) {
  return (
    <Form.Group
      className="d-flex align-items-center gap-2"
      controlId="searchMonster"
    >
      <Form.Label className="mb-0 text-nowrap">Search Monsters:</Form.Label>
      <Form.Control
        type="text"
        placeholder="Search monsters..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        onSubmit={(e) => e.preventDefault()}
      />
    </Form.Group>
  );
}
export default SearchMonster;
