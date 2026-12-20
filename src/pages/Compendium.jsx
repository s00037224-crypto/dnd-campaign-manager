import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import MonsterCard from "../components/MonsterCard.jsx";
import Loading from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import PaginationBar from "../components/PaginationBar";
import MonsterFilters from "../components/MonsterFilters.jsx";

//costant for the API URL, read from environment variables
const API_URL = import.meta.env.VITE_DND_API_URL;
const PAGE_SIZE = 12;

function Compendium() {
  const [monsters, setMonsters] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [challengeRating, setChallengeRating] = useState("");

  // State for filters
  const [search, setSearch] = useState("");
  const filteredMonsters = monsters.filter((monster) =>
    monster.name.toLowerCase().includes(search.toLowerCase()),
  );

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredMonsters.length / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleMonsters = filteredMonsters.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  );

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleChallengeRatingChange = (value) => {
    setChallengeRating(value);
    setCurrentPage(1);
    setLoading(true);
    setError(null);
  };

  const handleReset = () => {
    setSearch("");
    setCurrentPage(1);
    if (challengeRating !== "") {
      setChallengeRating("");
      setLoading(true);
      setError(null);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const fetchMonsters = async () => {
      // filtro per challenge rating
      const query = challengeRating
        ? `?challenge_rating=${challengeRating}`
        : "";
      try {
        const response = await fetch(`${API_URL}/monsters${query}`);
        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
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
  }, [challengeRating]);

  return (
    <>
      <div>
        <h1>Compendium</h1>
        <p>Search for monsters to use in your adventures!</p>
      </div>
      <ErrorMessage message={error} />
      <MonsterFilters
        search={search}
        onSearchChange={handleSearchChange}
        challengeRating={challengeRating}
        onChallengeRatingChange={handleChallengeRatingChange}
        onResetFilters={handleReset}
      />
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
