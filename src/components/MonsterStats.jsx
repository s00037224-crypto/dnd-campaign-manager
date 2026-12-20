import { Card, ListGroup } from "react-bootstrap";

function MonsterStats({ monster }) {
  return (
    <Card>
      <Card.Header>Basic stats</Card.Header>
      <ListGroup variant="flush">
        <ListGroup.Item className="d-flex justify-content-between">
          <span>Armor class</span>
          <strong>{monster.armor_class[0]?.value}</strong>
        </ListGroup.Item>
        <ListGroup.Item className="d-flex justify-content-between">
          <span>Hit points</span>
          <strong>{monster.hit_points}</strong>
        </ListGroup.Item>
        <ListGroup.Item className="d-flex justify-content-between">
          <span>Hit dice</span>
          <strong>{monster.hit_dice}</strong>
        </ListGroup.Item>
        <ListGroup.Item className="d-flex justify-content-between">
          <span>Speed</span>
          <strong>
            {Object.entries(monster.speed)
              .map(([type, value]) => `${type}: ${value}`)
              .join(", ")}
          </strong>
        </ListGroup.Item>
        <ListGroup.Item className="d-flex justify-content-between">
          <span>Challenge rating</span>
          <strong>
            {monster.challenge_rating} ({monster.xp} XP)
          </strong>
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
}

export default MonsterStats;
