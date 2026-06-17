import { Navigate, Outlet } from "react-router";
import { isAuthenticated } from "../../utils/authStorage"


export default function ProtectedRoute() {
    const authenticated = isAuthenticated();
    if(!authenticated){
        return <Navigate to={'/login'} replace/>
    }
  return <Outlet/>
}
