// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";
// import "./CSS/LoginSignup.css";

// const LoginSignup = () => {
//   const [isLogin, setIsLogin] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });
//   const [isAdminLogin, setIsAdminLogin] = useState(false);  
//   const { loginAsAdmin } = useContext(ShopContext);
//   const navigate = useNavigate();

//   // Admin credentials (static but user needs to input manually)
//   const adminCredentials = {
//     email: "vishvaraj@com",
//     password: "3311"
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (isLogin) {
//         if (isAdminLogin) {
//           // Admin login validation
//           if (formData.email === adminCredentials.email && formData.password === adminCredentials.password) {
//             loginAsAdmin();
//             navigate('/admin');
//             alert("🔐 Welcome Admin!");
//           } else {
//             alert("❌ Invalid admin credentials!\n");
//           }
//         } else {
//           // Regular user login
//           alert(`✅ Logged in as ${formData.email}`);
//         }
//       } else {
//         // Sign up
//         alert(`🎉 Account created for ${formData.name}`);
//       }
      
//       // Reset form
//       setFormData({ name: "", email: "", password: "" });
//       setIsAdminLogin(false);
//     } catch (error) {
//       alert("❌ Something went wrong, please try again!");
//     }
//   };

//   const handleAdminLoginClick = () => {
//     setIsAdminLogin(true);
//     // Don't pre-fill the form, let user input manually
//     setFormData({
//       name: "",
//       email: "",
//       password: ""
//     });
//   };

//   const handleBackToUserLogin = () => {
//     setIsAdminLogin(false);
//     setFormData({ name: "", email: "", password: "" });
//   };

//   return (
//     <div className="loginsignup">
//       <div className="loginsignup-container">
//         {/* Admin Login Header */}
//         {isAdminLogin && (
//           <div className="admin-login-header">
//             <button 
//               type="button" 
//               className="back-btn"
//               onClick={handleBackToUserLogin}
//             >
//               ← Back to User Login
//             </button>
//             {/* <h2>🔐 Admin Login</h2> */}
          
//           </div>
//         )}

//         {/* Main Form */}
//         <form className="loginsignup-form" onSubmit={handleSubmit}>
//           <h1>
//             {isAdminLogin ? "Admin Login" : (isLogin ? "Login" : "Sign Up")}
//           </h1>

//           <div className="loginsignup-fields">
//             {!isLogin && !isAdminLogin && (
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Your Name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//               />
//             )}
//             <input
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {!isAdminLogin && (
//             <p className="loginsignup-toggle">
//               {isLogin ? (
//                 <>
//                   Don't have an account?{" "}
//                   <span onClick={() => setIsLogin(false)}>Sign up here</span>
//                 </>
//               ) : (
//                 <>
//                   Already have an account?{" "}
//                   <span onClick={() => setIsLogin(true)}>Login here</span>
//                 </>
//               )}
//             </p>
//           )}

//           {!isLogin && !isAdminLogin && (
//             <div className="loginsignup-agree">
//               <input type="checkbox" id="agree" required />
//               <label htmlFor="agree">
//                 By continuing, I agree to the <b>Terms of Use</b> &{" "}
//                 <b>Privacy Policy</b>.
//               </label>
//             </div>
//           )}

//           <button type="submit" className="loginsignup-btn">
//             {isAdminLogin ? "Login as Admin" : (isLogin ? "Login" : "Continue")}
//           </button>
//         </form>

//         {/* Admin Access Section - Only show on regular login page */}
//         {isLogin && !isAdminLogin && (
//           <div className="admin-access">
//             <div className="admin-divider">
//               {/* <span>Admin Access</span> */}
//             </div>
//             <div className="admin-buttons">
//               <button 
//                 type="button" 
//                 className="admin-btn demo-btn"
//                 onClick={handleAdminLoginClick}
//               >
//                 {/* <span className="icon">🔐</span> */}
//                 <span className="text">Admin Login</span>
//               </button>
             
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
//  };
// export default LoginSignup;

// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";
// import "./CSS/LoginSignup.css";

// const LoginSignup = () => {
//   const navigate = useNavigate();
//   const { signup, login } = useContext(ShopContext);

//   const [isLogin, setIsLogin] = useState(true);
//   const [isLoading, setIsLoading] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // -------------------------------
//   // SUBMIT HANDLER (FIXED)
//   // -------------------------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     if (isLogin) {
//       // LOGIN
//       const result = await login({
//         email: form.email,
//         password: form.password,
//       });

//       if (result.ok) {
//         alert("Login successful!");

//         // FIXED — backend returns { userId, name, email, isAdmin, token }
//         if (result.isAdmin) navigate("/admin");
//         else navigate("/");

//         return setIsLoading(false);
//       }

//       alert(result.message || "Login failed.");
//       setIsLoading(false);
//     } else {
//       // SIGNUP
//       const result = await signup({
//         name: form.name,
//         email: form.email,
//         password: form.password,
//       });

//       if (result.ok) {
//         alert("Account created! Please log in.");
//         setIsLogin(true);
//         setIsLoading(false);
//         return;
//       }

//       alert(result.message || "Signup failed.");
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="loginsignup">
//       <div className="loginsignup-container">
//         <form className="loginsignup-form" onSubmit={handleSubmit}>
//           {/* TITLE */}
//           <h1>{isLogin ? "Login" : "Sign Up"}</h1>

//           {/* FORM FIELDS */}
//           <div className="loginsignup-fields">
//             {!isLogin && (
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Your Name"
//                 value={form.name}
//                 onChange={handleChange}
//                 required
//               />
//             )}

//             <input
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               value={form.email}
//               onChange={handleChange}
//               required
//             />

//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={form.password}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Toggle Text */}
//           <p className="loginsignup-toggle">
//             {isLogin ? (
//               <>
//                 Don't have an account?{" "}
//                 <span onClick={() => setIsLogin(false)}>Sign up here</span>
//               </>
//             ) : (
//               <>
//                 Already have an account?{" "}
//                 <span onClick={() => setIsLogin(true)}>Login here</span>
//               </>
//             )}
//           </p>

//           {/* Submit Button */}
//           <button type="submit" className="loginsignup-btn" disabled={isLoading}>
//             {isLoading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginSignup;

import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import "./CSS/LoginSignup.css";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { signup, login } = useContext(ShopContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // -------------------------------
    // LOGIN
    // -------------------------------
    if (isLogin || isAdminLogin) {
      const result = await login({
        email: formData.email,
        password: formData.password,
      });

      if (!result.ok) {
        alert(result.message);
        return;
      }

      // ⭐ READ ADMIN FLAG FROM CONTEXT RESULT
      if (result.isAdmin === true) {
        alert("Admin login successful!");
        navigate("/admin");
      } else {
        alert("User login successful!");
        navigate("/");
      }

      return;
    }

    // -------------------------------
    // SIGN UP
    // -------------------------------
    const res = await signup({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

    if (!res.ok) {
      alert(res.message);
      return;
    }

    alert("Signup successful!");
    setIsLogin(true);
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <form className="loginsignup-form" onSubmit={handleSubmit}>
          <h1>
            {isAdminLogin ? "Admin Login" : isLogin ? "Login" : "Sign Up"}
          </h1>

          <div className="loginsignup-fields">
            {/* SIGNUP ONLY */}
            {!isLogin && !isAdminLogin && (
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* LOGIN <-> SIGNUP LINKS */}
          {!isAdminLogin && (
            <p className="loginsignup-toggle">
              {isLogin ? (
                <>
                  Don't have an account?{" "}
                  <span onClick={() => setIsLogin(false)}>Sign up</span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span onClick={() => setIsLogin(true)}>Login</span>
                </>
              )}
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <button type="submit" className="loginsignup-btn">
            {isAdminLogin ? "Login as Admin" : isLogin ? "Login" : "Continue"}
          </button>
        </form>

        {/* ADMIN LOGIN BUTTON */}
        {isLogin && !isAdminLogin && (
          <button
            className="admin-btn"
            onClick={() => {
              setIsAdminLogin(true);
              setIsLogin(true);
            }}
          >
            Admin Login
          </button>
        )}
      </div>
    </div>
  );
};

export default LoginSignup;
