import { Row, Col } from "react-bootstrap";
import PathCard from "../components/PathCard.jsx";
import { useSelector } from "react-redux";
import HomeHero from "../components/HomeHero.jsx";
import HomeCarousel from "../components/HomeCarousel.jsx";

function Home() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div>
      <HomeHero />
      <Row xs={1} md={3} className="g-3 mb-4">
        <Col>
          <PathCard
            title="Explore the Compendium"
            text="Browse the complete Dungeons & Dragons compendium."
            to="/compendium"
            buttonText="Explore Compendium"
          />
        </Col>
        {user ? (
          <Col>
            <PathCard
              title="Manage Your Characters"
              text="Create and manage your Dungeons & Dragons characters."
              to="/characters"
              buttonText="Manage your Characters"
            />
          </Col>
        ) : (
          <Col>
            <PathCard
              title="Login to Create a Character"
              text="Create and manage your Dungeons & Dragons characters."
              to="/login"
              buttonText="Login"
            />
          </Col>
        )}

        {user?.role === "DM" && (
          <Col>
            <PathCard
              title="DM Dashboard"
              text="Manage your campaigns and adventures as a Dungeon Master."
              to="/dm-dashboard"
              buttonText="Go to DM Dashboard"
            />
          </Col>
        )}
      </Row>
      <h2 className="text-center mb-3">Monsters to meet</h2>
      <HomeCarousel />
    </div>
  );
}

export default Home;
