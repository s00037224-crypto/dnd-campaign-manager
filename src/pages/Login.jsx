import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/action/authActions";
import { useState } from "react";
import ErrorMessage from "../components/ErrorMessage";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const loginValidate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  //handle email
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors((prev) => ({ ...prev, email: undefined }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({ ...prev, password: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");

    const newErrors = loginValidate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);

    try {
      const ok = await dispatch(
        loginUser(email.trim().toLowerCase(), password),
      );
      if (ok) {
        navigate("/");
      } else {
        setLoginError("Invalid email or password");
      }
    } catch {
      setLoginError("Server unavailable, please try again later");
    } finally {
      setLoading(false);
    }
  };

  if (user) return <Navigate to="/" replace />;
  return (
    <Row className="justify-content-center my-5">
      <Col md={6} lg={4}>
        <Card>
          <Card.Body>
            <h1 className="h3 text-center mb-4">Log in</h1>

            <ErrorMessage message={loginError} />

            <Form noValidate onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="loginEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={handleEmailChange}
                  isInvalid={!!errors.email}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="loginPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={handlePasswordChange}
                  isInvalid={!!errors.password}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <Button type="submit" className="w-100" disabled={loading}>
                {loading ? "Logging in..." : "Log in"}
              </Button>
            </Form>
            <p className="text-center mt-3 mb-0">
              No account? <Link to="/register">Register</Link>
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default Login;
