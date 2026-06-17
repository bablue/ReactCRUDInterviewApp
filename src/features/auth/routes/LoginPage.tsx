import { useNavigate } from "react-router"
import { loginUser } from "../../../shared/utils/authStorage";

export function LoginPage() {
    const navigate= useNavigate();
    function handleLogin(){
        loginUser();
        navigate('/dashboard')
    }
  return (
    <div>
      <h1>Login</h1>
      <p>Sign in to access the enterprise portal.</p>

      <button type="button" onClick={handleLogin}>Login as demo user</button>
    </div>
  )
}
