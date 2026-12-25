import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import MonsterCard from "../components/MonsterCard.jsx";
import Loading from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import PaginationBar from "../components/PaginationBar";
import MonsterFilters from "../components/MonsterFilters.jsx";
import { useDispatch, useSelector } from "react-redux";
import { fetchMonsters } from "../redux/action/monsterActions.js";

//costant for the API URL, read from environment variables
//const API_URL = import.meta.env.VITE_DND_API_URL;
const PAGE_SIZE = 12;

function Compendium() {
  //const [monsters, setMonsters] = useState([]);
  //const [error, setError] = useState(null);
  //const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const list = useSelector((state) => state.monsters.list);
  const error = useSelector((state) => state.monsters.error);
  const loading = useSelector((state) => state.monsters.loading);

  const [challengeRating, setChallengeRating] = useState("");
  const monsters = list[challengeRating] || [];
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
  };

  const handleReset = () => {
    setSearch("");
    setCurrentPage(1);

    setChallengeRating("");
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    dispatch(fetchMonsters(challengeRating));
  }, [challengeRating, dispatch]);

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
