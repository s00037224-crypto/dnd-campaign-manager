import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer>
      <Container className="text-center">
        <small>Dnd Campaign Manager · {new Date().getFullYear()}</small>
      </Container>
    </footer>
  );
}
export default Footer;
