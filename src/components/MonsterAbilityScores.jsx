import { Card, Row, Col } from "react-bootstrap";

const ABILITIES = [
  { key: "strength", label: "STR" },
  { key: "dexterity", label: "DEX" },
  { key: "constitution", label: "CON" },
  { key: "intelligence", label: "INT" },
  { key: "wisdom", label: "WIS" },
  { key: "charisma", label: "CHA" },
];

const getModifier = (score) => {
  const modifier = Math.floor((score - 10) / 2);
  return modifier >= 0 ? `+${modifier}` : `${modifier}`;
};

function MonsterAbilityScores({ monster }) {
  return (
    <Card className="mb-3">
      <Card.Header>Ability scores</Card.Header>
      <Card.Body>
        <Row xs={3} md={6} className="g-2 text-center">
          {ABILITIES.map(({ key, label }) => (
            <Col key={key}>
              <div>{label}</div>
              <strong>{monster[key]}</strong>
              <div>{getModifier(monster[key])}</div>
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>
  );
}

export default MonsterAbilityScores;
