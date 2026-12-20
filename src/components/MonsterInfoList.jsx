import { Card, ListGroup, Badge } from "react-bootstrap";

function MonsterInfoList({ monster }) {
  const { proficiencies, senses, languages } = monster;
  const senseEntries = Object.entries(senses ?? {});

  return (
    <Card className="mb-3">
      <Card.Header>Proficiencies, senses and languages</Card.Header>
      <ListGroup variant="flush">
        {proficiencies?.length > 0 && (
          <ListGroup.Item>
            <strong>Proficiencies</strong>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {proficiencies.map((p) => (
                <Badge bg="info" key={p.proficiency.index}>
                  {p.proficiency.name} +{p.value}
                </Badge>
              ))}
            </div>
          </ListGroup.Item>
        )}

        {senseEntries.length > 0 && (
          <ListGroup.Item>
            <strong>Senses</strong>
            <ul className="mb-0 mt-2">
              {senseEntries.map(([key, value]) => (
                <li key={key}>
                  {key.replaceAll("_", " ")}: {value}
                </li>
              ))}
            </ul>
          </ListGroup.Item>
        )}

        {languages && (
          <ListGroup.Item>
            <strong>Languages</strong>
            <div>{languages}</div>
          </ListGroup.Item>
        )}
      </ListGroup>
    </Card>
  );
}

export default MonsterInfoList;
