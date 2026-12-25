import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function HomeHero() {
  const user = useSelector((state) => state.auth.user);

  return (
    <section className="bg-body-tertiary rounded-3 text-center p-5 my-4">
      <h1 className="display-5 fw-bold">Dnd Campaign Manager</h1>
      <p className="lead mx-auto mb-4" style={{ maxWidth: "40rem" }}>
        Browse the monsters, build your heroes and run your campaigns, all in
        one place.
      </p>
      {!user && (
        <Button as={Link} to="/register" size="lg" variant="primary">
          Join the adventure
        </Button>
      )}
    </section>
  );
}

export default HomeHero;
