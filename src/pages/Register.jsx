import {
  Form,
  Button,
  Card,
  Row,
  Col,
  FormGroup,
  FormLabel,
} from "react-bootstrap";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../redux/action/authActions";
import { useState } from "react";
import ErrorMessage from "../components/ErrorMessage";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PWD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,20}$/;

function Register() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [registerError, setRegisterError] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const registerValidate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!role) {
      newErrors.role = "Please select a Role";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (!PWD_REGEX.test(password)) {
      newErrors.password =
        "Password must be 8-20 characters and include letters and numbers";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Password and Confirm Password are different";
    }

    return newErrors;
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
    setErrors((prev) => ({ ...prev, name: undefined }));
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

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setErrors((prev) => ({ ...prev, role: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setRegisterError("");

    const newErrors = registerValidate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);

    try {
      const ok = await dispatch(
        registerUser(name.trim(), email.trim().toLowerCase(), role, password),
      );
      if (ok) {
        navigate("/");
      } else {
        setRegisterError("email already present");
      }
    } catch {
      setErrors({ email: "This email is already registered" });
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
            <h1 className="h3 text-center mb-4">Create your account!</h1>

            <ErrorMessage message={registerError} />

            <Form noValidate onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="registerName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Mario Rossi"
                  value={name}
                  onChange={handleNameChange}
                  isInvalid={!!errors.name}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="registerEmail">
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

              <Form.Group className="mb-3" controlId="registerPassword">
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
              <Form.Group className="mb-3" controlId="registerConfirmPassword">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  isInvalid={!!errors.confirmPassword}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.confirmPassword}
                </Form.Control.Feedback>
              </Form.Group>

              <FormGroup className="mb-3" controlId="registerRole">
                <FormLabel>Select your role:</FormLabel>
                <Form.Select
                  value={role}
                  onChange={handleRoleChange}
                  isInvalid={!!errors.role}
                >
                  <option value="">Select your Role</option>
                  <option value="Player">Player</option>
                  <option value="DM">Dungeon Master</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.role}
                </Form.Control.Feedback>
              </FormGroup>

              <Button type="submit" className="w-100" disabled={loading}>
                {loading ? "Registering" : "Register"}
              </Button>
            </Form>
            <p className="text-center mt-3 mb-0">
              Already have an Account ? <Link to="/login">Login</Link>
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default Register;
