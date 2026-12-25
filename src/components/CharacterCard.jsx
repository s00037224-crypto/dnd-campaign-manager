import { Card, Badge } from "react-bootstrap";

// Reusable presentational card for a single character.

export default function CharacterCard({
  id,
  name,
  race,
  charClass,
  level,
  description,
  type,
  campaignId,
}) {
  //const navigate = useNavigate();

  return (
    <Card>
      <Card.Header>{name}</Card.Header>
      <Card.Body>
        <Card.Title>
          {" "}
          Race:{race} - Class:{charClass} - Level:{level}
        </Card.Title>
        <Card.Text>{description}</Card.Text>
        <div className="d-flex flex-wrap gap-2">
          <Badge bg="secondary">{type}</Badge>

          {campaignId ? (
            <Badge bg="success">"In Campaing"</Badge>
          ) : (
            <Badge bg="secondary">"No Campaing"</Badge>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
