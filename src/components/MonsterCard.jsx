import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_DND_HOST || "https://www.dnd5eapi.co";

// Reusable presentational card for a single monster.
export default function MonsterCard({ name, index }) {
  const navigate = useNavigate();

  return (
    <Card className="h-100 shadow-sm monster-card">
      <div className="monster-card__poster">
        <Card.Img
          className="monster-card__img"
          loading="lazy"
          variant="top"
          src={`${API_URL}/api/images/monsters/${index}.png`}
          alt={name}
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/500x750?text=No+Poster";
          }}
        />
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="h6 text-center">{name}</Card.Title>
        <Button
          variant="primary"
          size="sm"
          className="mt-auto"
          onClick={() => navigate(`/compendium/monsters/${index}`)}
        >
          View details
        </Button>
      </Card.Body>
    </Card>
  );
}
