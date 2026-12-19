import { Alert } from "react-bootstrap";

// Reusable error banner.
export default function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <Alert variant="danger" className="my-3">
      {message}
    </Alert>
  );
}
