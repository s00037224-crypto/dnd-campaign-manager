import { useEffect } from "react";
import { Carousel, Row, Col } from "react-bootstrap";
import MonsterCard from "./MonsterCard.jsx";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Loader.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import { fetchMonsters } from "../redux/action/monsterActions.js";

function HomeCarousel() {
  const dispatch = useDispatch();
  const randomMonsters = useSelector((state) => state.monsters.random);
  const error = useSelector((state) => state.monsters.error);

  useEffect(() => {
    dispatch(fetchMonsters(""));
  }, [dispatch]);

  if (randomMonsters.length === 0) {
    return error ? <ErrorMessage message={error} /> : <Loader />;
  }
  return (
    <Carousel variant="dark" interval={null}>
      {randomMonsters.map((monster) => (
        <Carousel.Item key={monster.index} className="pb-5">
          <Row>
            <Col md={4} className="mx-auto">
              <MonsterCard name={monster.name} index={monster.index} />
            </Col>
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default HomeCarousel;
