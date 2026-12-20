import { Button, Row, Col } from "react-bootstrap";
import MonsterTraitList from "../components/MonsterTraitList.jsx";
import MonsterHeader from "../components/MonsterHeader.jsx";
import MonsterStats from "../components/MonsterStats.jsx";
import MonsterAbilityScores from "../components/MonsterAbilityScores.jsx";
import MonsterInfoList from "../components/MonsterInfoList.jsx";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Loading from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

const API_URL = import.meta.env.VITE_DND_API_URL;
const API_URL_IMAGE =
  import.meta.env.VITE_DND_HOST || "https://www.dnd5eapi.co";

function MonsterDetail() {
  const { category, index } = useParams();
  const navigate = useNavigate();
  const [monster, setMonster] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMonster = async () => {
      try {
        const response = await fetch(`${API_URL}/${category}/${index}`);
        if (response.status === 404) {
          throw new Error("Monster not found");
        }
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setMonster(data);
      } catch (err) {
        console.error("Error fetching monster:", err.message);
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMonster();
  }, [index, category]);

  if (error) {
    return <ErrorMessage message={error.message} />;
  }

  return (
    <>
      <Button variant="secondary" onClick={() => navigate("/compendium")}>
        Back to Compendium
      </Button>

      {loading ? (
        <Loading />
      ) : (
        <div>
          <MonsterHeader monster={monster} />

          <Row className="g-4">
            <Col md={6}>
              <img
                src={`${API_URL_IMAGE}/api/images/monsters/${index}.png`}
                alt={monster.name}
                className="img-fluid mb-3"
              />
              <MonsterStats monster={monster} />
            </Col>
            <Col md={6}>
              <MonsterAbilityScores monster={monster} />
              <MonsterInfoList monster={monster} />
            </Col>
          </Row>
          <MonsterTraitList
            title="Special abilities"
            items={monster.special_abilities}
          />
          <MonsterTraitList title="Actions" items={monster.actions} />
          <MonsterTraitList
            title="Legendary actions"
            items={monster.legendary_actions}
          />
          <MonsterTraitList title="Reactions" items={monster.reactions} />
        </div>
      )}
    </>
  );
}

export default MonsterDetail;
