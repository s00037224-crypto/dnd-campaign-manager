import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import MonsterCard from "../components/MonsterCard.jsx";
import Loading from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import PaginationBar from "../components/PaginationBar";

//costant for the API URL, read from environment variables
const API_URL = import.meta.env.VITE_DND_API_URL;
const PAGE_SIZE = 12;

function Compendium() {
  const [monsters, setMonsters] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(monsters.length / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleMonsters = monsters.slice(startIndex, startIndex + PAGE_SIZE);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const fetchMonsters = async () => {
      try {
        const response = await fetch(`${API_URL}/monsters`);
        if (!response.ok) {
          throw new Error(`Errore ${response.status}`);
        }
        const data = await response.json();
        setMonsters(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMonsters();
  }, []);

  return (
    <>
      <div>
        <h1>Compendium</h1>
        <p>Ricerca qui i mostri da usare nelle tue avventure!</p>
      </div>
      <ErrorMessage message={error} />
      {loading ? (
        <Loading />
      ) : (
        <>
          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {visibleMonsters.map((monster) => (
              <Col key={monster.index}>
                <MonsterCard name={monster.name} index={monster.index} />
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

export default Compendium;
