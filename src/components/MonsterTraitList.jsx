import { Accordion } from "react-bootstrap";

function MonsterTraitList({ title, items }) {
  if (!items || items.length === 0) return null;

  return (
    <section className="mt-4">
      <h3>{title}</h3>
      <Accordion alwaysOpen>
        {items.map((item, i) => (
          <Accordion.Item eventKey={String(i)} key={item.name}>
            <Accordion.Header>{item.name}</Accordion.Header>
            <Accordion.Body style={{ whiteSpace: "pre-line" }}>
              {item.desc}
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </section>
  );
}

export default MonsterTraitList;
