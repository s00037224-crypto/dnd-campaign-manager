import { useState, useEffect } from "react";
import { Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Loading from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import PaginationBar from "../components/PaginationBar";
import { useDispatch, useSelector } from "react-redux";
import { fetchCharacters } from "../redux/action/characterActions.js";
import CharacterCard from "../components/CharacterCard.jsx";

//costant for the API URL, read from environment variables
//const API_URL = import.meta.env.VITE_DND_API_URL;
const PAGE_SIZE = 12;

function Character() {
  //const [monsters, setMonsters] = useState([]);
  //const [error, setError] = useState(null);
  //const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const list = useSelector((state) => state.characters.list);
  const error = useSelector((state) => state.characters.error);
  const loading = useSelector((state) => state.characters.loading);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(list.length / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleCharacters = list.slice(startIndex, startIndex + PAGE_SIZE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    dispatch(fetchCharacters(user.id));
  }, [user.id, dispatch]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h2 mb-0">
          {user.role === "DM" ? "My characters and NPCs" : "My characters"}
        </h1>
        <Button as={Link} to="/characters/new">
          New Character
        </Button>
      </div>
      <ErrorMessage message={error} />

      {!loading && list.length === 0 && !error && (
        <p className="text-center text-muted my-5">
          You have no characters yet. Create your first one!
        </p>
      )}

      {loading ? (
        <Loading />
      ) : (
        <>
          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {visibleCharacters.map((character) => (
              <Col key={character.id}>
                <CharacterCard
                  name={character.name}
                  id={character.id}
                  race={character.race}
                  charClass={character.charClass}
                  level={character.level}
                  description={character.description}
                  type={character.type}
                  campaignId={character.campaignId}
                />
              </Col>
            ))}
          </Row>
        </>
      )}
      {totalPages > 1 && (
        <PaginationBar
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </>
  );
}

export default Character;
