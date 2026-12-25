import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function ProtectedRoutes({ children, role }) {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  } else if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  } else {
    return children;
  }
}

export default ProtectedRoutes;
