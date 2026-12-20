import { Alert } from "react-bootstrap";

// Reusable error banner.
function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <Alert variant="danger" className="my-3">
      {message}
    </Alert>
  );
}
export default ErrorMessage;
