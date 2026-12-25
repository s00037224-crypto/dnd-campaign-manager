import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function PathCard({ title, text, to, buttonText }) {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate(to);
  };

  return (
    <Card className="text-center">
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{text}</Card.Text>
        <Button variant="primary" onClick={handleButtonClick}>
          {buttonText}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default PathCard;
