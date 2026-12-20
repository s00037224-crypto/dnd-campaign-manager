import { Spinner } from "react-bootstrap";

// Reusable loading indicator (conditional rendering helper).
function Loader({ text = "Loading..." }) {
  return (
    <div className="text-center my-5">
      <Spinner animation="border" role="status" variant="primary" />
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
}
export default Loader;
