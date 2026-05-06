
// import "./Login.css";
// import { useNavigate } from "react-router-dom";

// function login(){
//   alert("successfully login");
// }

// function Login() {
//   const navigate = useNavigate();

//   return (
//     <div className="login">
//       <div className="container">


//         <div className="login-img">
//           <img
//             src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=60"
//             alt="login-img"
//           />
//         </div>

//         <div className="login-content">
//           <h2>Welcome</h2>
//           <p>Login </p>

//           <input type="name" placeholder="abc" />
//           <input type="password" placeholder="Enter password" />

//           <button onClick={()=>login()
//           }>Login</button>
//         </div>
//         <span className="close-btn" onClick={() => navigate(-1)}>
//           ✖
//         </span>
//       </div>
//     </div>
//   );
// }

// export default Login;



import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { loginUser } from "../store/authSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error, user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.type === "password" ? "password" : "username"]:
        e.target.value,
    });
  };

 
  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  return (
    <div className="login">
      <div className="container">
        <div className="login-img">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=60"
            alt="login-img"
          />
        </div>

        <div className="login-content">
          <h2>Welcome</h2>
          <p>Login</p>

          <input
            type="text"
            placeholder="Username"
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Enter password"
            onChange={handleChange}
          />

          <button onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          {error && <p style={{ color: "red" }}>{error}</p>}

       
          {user && <p style={{ color: "green" }}>Welcome {user.username}</p>}
        </div>

        <span className="close-btn" onClick={() => navigate(-1)}>
          X
        </span>
      </div>
    </div>
  );
}

export default Login;