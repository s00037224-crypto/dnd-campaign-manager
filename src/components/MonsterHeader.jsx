import { Badge } from "react-bootstrap";

function MonsterHeader({ monster }) {
  return (
    <div className="mb-4">
      <h1>{monster.name}</h1>
      <div className="d-flex flex-wrap gap-2">
        <Badge bg="info">{monster.size}</Badge>
        <Badge bg="info">{monster.type}</Badge>
        <Badge bg="info">{monster.alignment}</Badge>
      </div>
    </div>
  );
}

export default MonsterHeader;
