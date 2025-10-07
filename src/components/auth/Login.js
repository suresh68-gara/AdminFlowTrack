

// // import React, { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";

// // function LoginPage() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [isHovered, setIsHovered] = useState(false);
// //   const [activeInput, setActiveInput] = useState(null);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const { login } = useAuth();
// //   const navigate = useNavigate();

// //   // Floating animation elements
// //   const [particles, setParticles] = useState([]);

// //   useEffect(() => {
// //     // Create floating particles
// //     const newParticles = Array.from({ length: 15 }, (_, i) => ({
// //       id: i,
// //       size: Math.random() * 4 + 2,
// //       left: Math.random() * 100,
// //       animationDelay: Math.random() * 20,
// //       duration: Math.random() * 10 + 10
// //     }));
// //     setParticles(newParticles);
// //   }, []);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setIsLoading(true);

// //     // Simulate API call with beautiful loading animation
// //     await new Promise(resolve => setTimeout(resolve, 1500));

// //     const userData = {
// //       name: email.split("@")[0],
// //       email,
// //       avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split("@")[0])}&background=3B82F6&color=fff`
// //     };

// //     login(userData);
// //     navigate("/for-you");
// //     setIsLoading(false);
// //   };

// //   const togglePasswordVisibility = () => {
// //     setShowPassword(!showPassword);
// //   };

// //   const styles = {
// //     container: {
// //       display: "flex",
// //       justifyContent: "center",
// //       alignItems: "center",
// //       minHeight: "100vh",
// //       backgroundColor: "#1f2937",
// //       background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
// //       padding: "20px",
// //       fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
// //       position: "relative",
// //       overflow: "hidden"
// //     },
// //     particlesContainer: {
// //       position: "absolute",
// //       top: 0,
// //       left: 0,
// //       width: "100%",
// //       height: "100%",
// //       pointerEvents: "none"
// //     },
// //     particle: {
// //       position: "absolute",
// //       backgroundColor: "rgba(59, 130, 246, 0.3)",
// //       borderRadius: "50%",
// //       animation: "float 20s infinite linear"
// //     },
// //     card: {
// //       backgroundColor: "rgba(255, 255, 255, 0.05)",
// //       backdropFilter: "blur(20px)",
// //       padding: "50px 40px",
// //       borderRadius: "20px",
// //       boxShadow: `
// //         0 25px 50px -12px rgba(0, 0, 0, 0.5),
// //         inset 0 1px 0 rgba(255, 255, 255, 0.1)
// //       `,
// //       width: "100%",
// //       maxWidth: "420px",
// //       border: "1px solid rgba(255, 255, 255, 0.1)",
// //       position: "relative",
// //       zIndex: 10,
// //       animation: "slideUp 0.8s ease-out"
// //     },
// //     cardGlow: {
// //       position: "absolute",
// //       top: 0,
// //       left: 0,
// //       right: 0,
// //       height: "1px",
// //       background: "linear-gradient(90deg, transparent, #3B82F6, transparent)",
// //       animation: "glow 3s ease-in-out infinite"
// //     },
// //     logo: {
// //       textAlign: "center",
// //       marginBottom: "40px",
// //       animation: "fadeIn 1s ease-out"
// //     },
// //     logoText: {
// //       fontSize: "42px",
// //       fontWeight: "800",
// //       background: "linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)",
// //       WebkitBackgroundClip: "text",
// //       WebkitTextFillColor: "transparent",
// //       backgroundClip: "text",
// //       margin: "0",
// //       letterSpacing: "-0.02em"
// //     },
// //     tagline: {
// //       textAlign: "center",
// //       color: "#9CA3AF",
// //       fontSize: "14px",
// //       marginTop: "8px",
// //       fontWeight: "400",
// //       letterSpacing: "0.02em"
// //     },
// //     title: {
// //       textAlign: "center",
// //       marginBottom: "35px",
// //       fontSize: "28px",
// //       fontWeight: "700",
// //       color: "#F9FAFB",
// //       marginTop: "0"
// //     },
// //     inputGroup: {
// //       marginBottom: "25px",
// //       position: "relative"
// //     },
// //     label: {
// //       display: "block",
// //       marginBottom: "8px",
// //       fontSize: "14px",
// //       fontWeight: "600",
// //       color: "#E5E7EB",
// //       transition: "all 0.3s ease"
// //     },
// //     inputContainer: {
// //       position: "relative",
// //       transition: "all 0.3s ease"
// //     },
// //     input: {
// //       width: "100%",
// //       padding: "16px 50px 16px 20px",
// //       borderRadius: "12px",
// //       border: "2px solid rgba(255, 255, 255, 0.1)",
// //       fontSize: "15px",
// //       color: "#F9FAFB",
// //       backgroundColor: "rgba(255, 255, 255, 0.05)",
// //       transition: "all 0.3s ease",
// //       boxSizing: "border-box",
// //       fontFamily: "inherit"
// //     },
// //     inputFocus: {
// //       borderColor: "#3B82F6",
// //       backgroundColor: "rgba(59, 130, 246, 0.05)",
// //       boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.1)",
// //       transform: "translateY(-2px)"
// //     },
// //     inputIcon: {
// //       position: "absolute",
// //       right: "15px",
// //       top: "50%",
// //       transform: "translateY(-50%)",
// //       color: "#9CA3AF",
// //       transition: "all 0.3s ease",
// //       fontSize: "18px",
// //       width: "20px",
// //       height: "20px",
// //       display: "flex",
// //       alignItems: "center",
// //       justifyContent: "center"
// //     },
// //     eyeIcon: {
// //       position: "absolute",
// //       right: "15px",
// //       top: "50%",
// //       transform: "translateY(-50%)",
// //       color: "#9CA3AF",
// //       transition: "all 0.3s ease",
// //       cursor: "pointer",
// //       fontSize: "18px",
// //       background: "none",
// //       border: "none",
// //       padding: "5px",
// //       borderRadius: "4px",
// //       width: "20px",
// //       height: "20px",
// //       display: "flex",
// //       alignItems: "center",
// //       justifyContent: "center"
// //     },
// //     eyeIconHover: {
// //       backgroundColor: "rgba(255, 255, 255, 0.1)",
// //       color: "#3B82F6"
// //     },
// //     button: {
// //       width: "100%",
// //       padding: "16px",
// //       border: "none",
// //       borderRadius: "12px",
// //       background: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
// //       color: "#FFFFFF",
// //       fontWeight: "600",
// //       fontSize: "15px",
// //       cursor: "pointer",
// //       transition: "all 0.3s ease",
// //       position: "relative",
// //       overflow: "hidden",
// //       boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)"
// //     },
// //     buttonHover: {
// //       transform: "translateY(-3px)",
// //       boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)"
// //     },
// //     buttonDisabled: {
// //       opacity: "0.6",
// //       cursor: "not-allowed",
// //       transform: "none"
// //     },
// //     buttonGlow: {
// //       position: "absolute",
// //       top: "0",
// //       left: "-100%",
// //       width: "100%",
// //       height: "100%",
// //       background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
// //       transition: "left 0.5s ease"
// //     },
// //     loadingSpinner: {
// //       width: "20px",
// //       height: "20px",
// //       border: "2px solid rgba(255,255,255,0.3)",
// //       borderTop: "2px solid #FFFFFF",
// //       borderRadius: "50%",
// //       animation: "spin 1s linear infinite",
// //       margin: "0 auto"
// //     },
// //     footer: {
// //       textAlign: "center",
// //       marginTop: "30px",
// //       paddingTop: "25px",
// //       borderTop: "1px solid rgba(255, 255, 255, 0.1)"
// //     },
// //     footerText: {
// //       color: "#9CA3AF",
// //       fontSize: "12px",
// //       margin: "0"
// //     },
// //     link: {
// //       color: "#60A5FA",
// //       textDecoration: "none",
// //       fontWeight: "500",
// //       transition: "all 0.3s ease",
// //       position: "relative"
// //     },
// //     linkHover: {
// //       color: "#3B82F6"
// //     }
// //   };

// //   const isFormValid = email && password;
// //   const [isEyeHovered, setIsEyeHovered] = useState(false);

// //   // SVG Icons
// //   const EmailIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
// //       <polyline points="22,6 12,13 2,6"/>
// //     </svg>
// //   );

// //   const EyeIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
// //       <circle cx="12" cy="12" r="3"/>
// //     </svg>
// //   );

// //   const EyeOffIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
// //       <line x1="1" y1="1" x2="23" y2="23"/>
// //     </svg>
// //   );

// //   const LockIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
// //       <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
// //     </svg>
// //   );

// //   return (
// //     <div style={styles.container}>
// //       {/* Animated Background Particles */}
// //       <div style={styles.particlesContainer}>
// //         {particles.map(particle => (
// //           <div
// //             key={particle.id}
// //             style={{
// //               ...styles.particle,
// //               width: `${particle.size}px`,
// //               height: `${particle.size}px`,
// //               left: `${particle.left}%`,
// //               top: "-20px",
// //               animationDelay: `${particle.animationDelay}s`,
// //               animationDuration: `${particle.duration}s`
// //             }}
// //           />
// //         ))}
// //       </div>

// //       {/* Login Card */}
// //       <div style={styles.card}>
// //         <div style={styles.cardGlow} />
        
// //         {/* Logo Section */}
// //         <div style={styles.logo}>
// //           <h1 style={styles.logoText}>Flow Track</h1>
// //           <p style={styles.tagline}>Modern Project Management Solution</p>
// //         </div>

// //         <h2 style={styles.title}>Welcome Back</h2>
        
// //         <form onSubmit={handleSubmit}>
// //           {/* Email Input */}
// //           <div style={styles.inputGroup}>
// //             <label style={styles.label}>Email Address</label>
// //             <div style={styles.inputContainer}>
// //               <input
// //                 type="email"
// //                 placeholder="Enter your email"
// //                 value={email}
// //                 onChange={(e) => setEmail(e.target.value)}
// //                 onFocus={() => setActiveInput('email')}
// //                 onBlur={() => setActiveInput(null)}
// //                 style={{
// //                   ...styles.input,
// //                   ...(activeInput === 'email' || email ? styles.inputFocus : {})
// //                 }}
// //                 required
// //               />
// //               <span style={styles.inputIcon}>
// //                 <EmailIcon />
// //               </span>
// //             </div>
// //           </div>

// //           {/* Password Input */}
// //           <div style={styles.inputGroup}>
// //             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
// //               <label style={styles.label}>Password</label>
// //               <a 
// //                 href="#" 
// //                 style={{
// //                   ...styles.link,
// //                   fontSize: "13px"
// //                 }}
// //                 onMouseEnter={() => setIsHovered(true)}
// //                 onMouseLeave={() => setIsHovered(false)}
// //               >
// //                 {/* Forgot password? */}
// //               </a>
// //             </div>
// //             <div style={styles.inputContainer}>
// //               <input
// //                 type={showPassword ? "text" : "password"}
// //                 placeholder="Enter your password"
// //                 value={password}
// //                 onChange={(e) => setPassword(e.target.value)}
// //                 onFocus={() => setActiveInput('password')}
// //                 onBlur={() => setActiveInput(null)}
// //                 style={{
// //                   ...styles.input,
// //                   ...(activeInput === 'password' || password ? styles.inputFocus : {})
// //                 }}
// //                 required
// //               />
// //               <span style={styles.inputIcon}>
// //                 <LockIcon />
// //               </span>
// //               <button
// //                 type="button"
// //                 style={{
// //                   ...styles.eyeIcon,
// //                   ...(isEyeHovered ? styles.eyeIconHover : {})
// //                 }}
// //                 onClick={togglePasswordVisibility}
// //                 onMouseEnter={() => setIsEyeHovered(true)}
// //                 onMouseLeave={() => setIsEyeHovered(false)}
// //                 title={showPassword ? "Hide password" : "Show password"}
// //               >
// //                 {showPassword ? <EyeOffIcon /> : <EyeIcon />}
// //               </button>
// //             </div>
// //           </div>

// //           {/* Submit Button */}
// //           <button 
// //             type="submit" 
// //             style={{
// //               ...styles.button,
// //               ...(isFormValid && !isLoading && isHovered ? styles.buttonHover : {}),
// //               ...(!isFormValid || isLoading ? styles.buttonDisabled : {})
// //             }}
// //             disabled={!isFormValid || isLoading}
// //             onMouseEnter={() => setIsHovered(true)}
// //             onMouseLeave={() => setIsHovered(false)}
// //           >
// //             {isLoading ? (
// //               <div style={styles.loadingSpinner}></div>
// //             ) : (
// //               <>
// //                 Sign In
// //                 <div style={{
// //                   ...styles.buttonGlow,
// //                   left: isHovered ? '100%' : '-100%'
// //                 }} />
// //               </>
// //             )}
// //           </button>
// //         </form>

// //         {/* Footer */}
// //         <div style={styles.footer}>
// //           <p style={styles.footerText}>
// //             New to Flow Track?{" "}
// //             <a 
// //               href="#" 
// //               style={styles.link}
// //               onMouseEnter={() => setIsHovered(true)}
// //               onMouseLeave={() => setIsHovered(false)}
// //             >
// //               Get started
// //             </a>
// //           </p>
// //           <p style={{ ...styles.footerText, marginTop: "10px" }}>
// //             © 2025 Vunathi Technologies Pvt Ltd
// //           </p>
// //         </div>
// //       </div>

// //       {/* CSS Animations */}
// //       <style>
// //         {`
// //           @keyframes float {
// //             0% {
// //               transform: translateY(0) rotate(0deg);
// //               opacity: 0;
// //             }
// //             10% {
// //               opacity: 1;
// //             }
// //             90% {
// //               opacity: 1;
// //             }
// //             100% {
// //               transform: translateY(100vh) rotate(360deg);
// //               opacity: 0;
// //             }
// //           }

// //           @keyframes slideUp {
// //             0% {
// //               opacity: 0;
// //               transform: translateY(30px);
// //             }
// //             100% {
// //               opacity: 1;
// //               transform: translateY(0);
// //             }
// //           }

// //           @keyframes fadeIn {
// //             0% {
// //               opacity: 0;
// //               transform: scale(0.9);
// //             }
// //             100% {
// //               opacity: 1;
// //               transform: scale(1);
// //             }
// //           }

// //           @keyframes glow {
// //             0%, 100% {
// //               opacity: 0.5;
// //             }
// //             50% {
// //               opacity: 1;
// //             }
// //           }

// //           @keyframes spin {
// //             0% { transform: rotate(0deg); }
// //             100% { transform: rotate(360deg); }
// //           }

// //           input:focus {
// //             outline: none;
// //             border-color: #3B82F6 !important;
// //             background-color: rgba(59, 130, 246, 0.05) !important;
// //             box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1) !important;
// //             transform: translateY(-2px) !important;
// //           }

// //           button:hover:not(:disabled) {
// //             transform: translateY(-3px) !important;
// //             box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4) !important;
// //           }

// //           a:hover {
// //             color: #3B82F6 !important;
// //           }

// //           .eye-button:hover {
// //             background-color: rgba(255, 255, 255, 0.1) !important;
// //             color: #3B82F6 !important;
// //           }
// //         `}
// //       </style>
// //     </div>
// //   );
// // }

// // export default LoginPage;





// // import React, { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";

// // function LoginPage() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [isSignInHovered, setIsSignInHovered] = useState(false); // Renamed for clarity
// //   const [activeInput, setActiveInput] = useState(null);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [isEyeHovered, setIsEyeHovered] = useState(false); // State for eye icon hover
// //   const [isForgotPasswordHovered, setIsForgotPasswordHovered] = useState(false); // State for forgot password link hover
// //   const [isGetStartedHovered, setIsGetStartedHovered] = useState(false); // State for get started link hover

// //   const { login } = useAuth();
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setIsLoading(true);

// //     // Simulate API call with a delay
// //     await new Promise(resolve => setTimeout(resolve, 1500));

// //     const userData = {
// //       name: email.split("@")[0],
// //       email,
// //       avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split("@")[0])}&background=3B82F6&color=fff`
// //     };

// //     login(userData);
// //     navigate("/for-you"); // Redirect to a protected route after login
// //     setIsLoading(false);
// //   };

// //   const togglePasswordVisibility = () => {
// //     setShowPassword(!showPassword);
// //   };

// //   const isFormValid = email && password;

// //   // SVG Icons
// //   const EmailIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
// //       <polyline points="22,6 12,13 2,6"/>
// //     </svg>
// //   );

// //   const EyeIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
// //       <circle cx="12" cy="12" r="3"/>
// //     </svg>
// //   );

// //   const EyeOffIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
// //       <line x1="1" y1="1" x2="23" y2="23"/>
// //     </svg>
// //   );

// //   const LockIcon = () => (
// //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
// //       <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
// //       <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
// //     </svg>
// //   );

// //   return (
// //     <div style={styles.container}>
// //       {/* Login Card */}
// //       <div style={styles.card}>
// //         <div style={styles.cardGlow} />
        
// //         {/* Logo Section */}
// //         <div style={styles.logo}>
// //           <h1 style={styles.logoText}>FLOW TRACK</h1>
// //           <p style={styles.tagline}>Modern Project Managament Solution</p>
// //         </div>

// //         <h2 style={styles.title}>Welcome User</h2>
        
// //         <form onSubmit={handleSubmit}>
// //           {/* Email Input */}
// //           <div style={styles.inputGroup}>
// //             <label style={styles.label}>Email Address</label>
// //             <div style={styles.inputContainer}>
// //               <input
// //                 type="email"
// //                 placeholder="Enter your email"
// //                 value={email}
// //                 onChange={(e) => setEmail(e.target.value)}
// //                 onFocus={() => setActiveInput('email')}
// //                 onBlur={() => setActiveInput(null)}
// //                 style={{
// //                   ...styles.input,
// //                   ...(activeInput === 'email' || email ? styles.inputFocus : {})
// //                 }}
// //                 required
// //               />
// //               <span style={styles.inputIcon}>
// //                 <EmailIcon />
// //               </span>
// //             </div>
// //           </div>

// //           {/* Password Input */}
// //           <div style={styles.inputGroup}>
// //             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
// //               <label style={styles.label}>Password</label>
// //               {/* <a 
// //                 href="#" 
// //                 style={{
// //                   ...styles.link,
// //                   fontSize: "13px",
// //                   ...(isForgotPasswordHovered ? styles.linkHover : {})
// //                 }}
// //                 onMouseEnter={() => setIsForgotPasswordHovered(true)}
// //                 onMouseLeave={() => setIsForgotPasswordHovered(false)}
// //               >
// //                 Forgot password?
// //               </a> */}
// //             </div>
// //             <div style={styles.inputContainer}>
// //               <input
// //                 type={showPassword ? "text" : "password"}
// //                 placeholder="Enter your password"
// //                 value={password}
// //                 onChange={(e) => setPassword(e.target.value)}
// //                 onFocus={() => setActiveInput('password')}
// //                 onBlur={() => setActiveInput(null)}
// //                 style={{
// //                   ...styles.input,
// //                   ...(activeInput === 'password' || password ? styles.inputFocus : {})
// //                 }}
// //                 required
// //               />
// //               <span style={styles.inputIcon}>
// //                 <LockIcon />
// //               </span>
// //               <button
// //                 type="button"
// //                 style={{
// //                   ...styles.eyeIcon,
// //                   ...(isEyeHovered ? styles.eyeIconHover : {})
// //                 }}
// //                 onClick={togglePasswordVisibility}
// //                 onMouseEnter={() => setIsEyeHovered(true)}
// //                 onMouseLeave={() => setIsEyeHovered(false)}
// //                 title={showPassword ? "Hide password" : "Show password"}
// //               >
// //                 {showPassword ? <EyeOffIcon /> : <EyeIcon />}
// //               </button>
// //             </div>
// //           </div>

// //           {/* Submit Button */}
// //           <button 
// //             type="submit" 
// //             style={{
// //               ...styles.button,
// //               ...(isFormValid && !isLoading && isSignInHovered ? styles.buttonHover : {}),
// //               ...(!isFormValid || isLoading ? styles.buttonDisabled : {})
// //             }}
// //             disabled={!isFormValid || isLoading}
// //             onMouseEnter={() => setIsSignInHovered(true)}
// //             onMouseLeave={() => setIsSignInHovered(false)}
// //           >
// //             {isLoading ? (
// //               <div style={styles.loadingSpinner}></div>
// //             ) : (
// //               <>
// //                 Sign In
// //                 <div style={{
// //                   ...styles.buttonGlow,
// //                   left: isSignInHovered ? '100%' : '-100%'
// //                 }} />
// //               </>
// //             )}
// //           </button>
// //         </form>

// //         {/* Footer */}
// //         <div style={styles.footer}>
// //           <p style={styles.footerText}>
// //             New to Flow Track?{" "}
// //             <a 
// //               href="#" 
// //               style={{
// //                 ...styles.link,
// //                 ...(isGetStartedHovered ? styles.linkHover : {})
// //               }}
// //               onMouseEnter={() => setIsGetStartedHovered(true)}
// //               onMouseLeave={() => setIsGetStartedHovered(false)}
// //             >
// //               Get started
// //             </a>
// //           </p>
// //           <p style={{ ...styles.footerText, marginTop: "10px" }}>
// //             © 2025 Vunathi Technologies Pvt Ltd
// //           </p>
// //         </div>
// //       </div>

// //       {/* CSS Animations */}
// //       <style>
// //         {`
// //           /* Removed floating particles as they are not in the provided image */

// //           @keyframes slideUp {
// //             0% {
// //               opacity: 0;
// //               transform: translateY(30px);
// //             }
// //             100% {
// //               opacity: 1;
// //               transform: translateY(0);
// //             }
// //           }

// //           @keyframes fadeIn {
// //             0% {
// //               opacity: 0;
// //               transform: scale(0.9);
// //             }
// //             100% {
// //               opacity: 1;
// //               transform: scale(1);
// //             }
// //           }

// //           @keyframes glow {
// //             0%, 100% {
// //               opacity: 0.5;
// //             }
// //             50% {
// //               opacity: 1;
// //             }
// //           }

// //           @keyframes spin {
// //             0% { transform: rotate(0deg); }
// //             100% { transform: rotate(360deg); }
// //           }

// //           /* General reset for input focus to ensure custom styles take precedence */
// //           input:focus {
// //             outline: none;
// //           }

// //           /* Applying styles from the image */
// //           body {
// //             margin: 0;
// //             padding: 0;
// //             box-sizing: border-box;
// //           }
// //         `}
// //       </style>
// //     </div>
// //   );
// // }

// // const styles = {
// //   container: {
// //     display: "flex",
// //     justifyContent: "center",
// //     alignItems: "center",
// //     minHeight: "100vh",
// //     backgroundColor: "#2196F3", // Solid blue background from the image
// //     padding: "20px",
// //     fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
// //     position: "relative",
// //     overflow: "hidden"
// //   },
// //   card: {
// //     backgroundColor: "#E0F2F7", // Light blue card background from the image
// //     padding: "50px 40px",
// //     borderRadius: "20px",
// //     boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.2)`, // Adjusted shadow
// //     width: "100%",
// //     maxWidth: "420px",
// //     border: "none", // No border as in the image
// //     position: "relative",
// //     zIndex: 10,
// //     animation: "slideUp 0.8s ease-out"
// //   },
// //   cardGlow: { // Keeping glow but it might not be visible with solid background
// //     position: "absolute",
// //     top: 0,
// //     left: 0,
// //     right: 0,
// //     height: "1px",
// //     background: "linear-gradient(90deg, transparent, #3B82F6, transparent)",
// //     animation: "glow 3s ease-in-out infinite"
// //   },
// //   logo: {
// //     textAlign: "center",
// //     marginBottom: "40px",
// //     animation: "fadeIn 1s ease-out"
// //   },
// //   logoText: {
// //     fontSize: "42px",
// //     fontWeight: "800",
// //     color: "#333", // Darker text for Flow Track from the image
// //     margin: "0",
// //     letterSpacing: "-0.02em"
// //   },
// //   tagline: {
// //     textAlign: "center",
// //     color: "#666", // Darker text for tagline from the image
// //     fontSize: "14px",
// //     marginTop: "8px",
// //     fontWeight: "400",
// //     letterSpacing: "0.02em"
// //   },
// //   title: {
// //     textAlign: "center",
// //     marginBottom: "35px",
// //     fontSize: "28px",
// //     fontWeight: "700",
// //     color: "#333", // Darker text for Welcome User from the image
// //     marginTop: "0"
// //   },
// //   inputGroup: {
// //     marginBottom: "25px",
// //     position: "relative"
// //   },
// //   label: {
// //     display: "block",
// //     marginBottom: "8px",
// //     fontSize: "14px",
// //     fontWeight: "600",
// //     color: "#333", // Darker label text from the image
// //     transition: "all 0.3s ease"
// //   },
// //   inputContainer: {
// //     position: "relative",
// //     transition: "all 0.3s ease"
// //   },
// //   input: {
// //     width: "100%",
// //     padding: "16px 50px 16px 20px",
// //     borderRadius: "12px",
// //     border: "1px solid #ccc", // Light gray border from the image
// //     fontSize: "15px",
// //     color: "#333", // Darker text for input from the image
// //     backgroundColor: "#fff", // White background from the image
// //     transition: "all 0.3s ease",
// //     boxSizing: "border-box",
// //     fontFamily: "inherit"
// //   },
// //   inputFocus: {
// //     borderColor: "#2196F3", // Blue border on focus
// //     boxShadow: "0 0 0 3px rgba(33, 150, 243, 0.3)", // Blue shadow on focus
// //     transform: "none" // No transform on focus as in the image
// //   },
// //   inputIcon: {
// //     position: "absolute",
// //     right: "15px",
// //     top: "50%",
// //     transform: "translateY(-50%)",
// //     color: "#666", // Darker icon color from the image
// //     transition: "all 0.3s ease",
// //     fontSize: "18px",
// //     width: "20px",
// //     height: "20px",
// //     display: "flex",
// //     alignItems: "center",
// //     justifyContent: "center"
// //   },
// //   eyeIcon: {
// //     position: "absolute",
// //     right: "15px",
// //     top: "50%",
// //     transform: "translateY(-50%)",
// //     color: "#666", // Darker icon color
// //     transition: "all 0.3s ease",
// //     cursor: "pointer",
// //     fontSize: "18px",
// //     background: "none",
// //     border: "none",
// //     padding: "5px",
// //     borderRadius: "4px",
// //     width: "20px",
// //     height: "20px",
// //     display: "flex",
// //     alignItems: "center",
// //     justifyContent: "center"
// //   },
// //   eyeIconHover: {
// //     backgroundColor: "rgba(0, 0, 0, 0.05)", // Slightly darker background on hover
// //     color: "#2196F3" // Blue on hover
// //   },
// //   button: {
// //     width: "100%",
// //     padding: "16px",
// //     border: "none",
// //     borderRadius: "12px",
// //     backgroundColor: "#3F51B5", // Solid blue button from the image
// //     color: "#FFFFFF",
// //     fontWeight: "600",
// //     fontSize: "15px",
// //     cursor: "pointer",
// //     transition: "all 0.3s ease",
// //     position: "relative",
// //     overflow: "hidden",
// //     boxShadow: "0 4px 15px rgba(63, 81, 181, 0.3)" // Shadow adjusted to button color
// //   },
// //   buttonHover: {
// //     transform: "translateY(-3px)",
// //     boxShadow: "0 8px 25px rgba(63, 81, 181, 0.4)" // Shadow adjusted to button color
// //   },
// //   buttonDisabled: {
// //     opacity: "0.6",
// //     cursor: "not-allowed",
// //     transform: "none"
// //   },
// //   buttonGlow: {
// //     position: "absolute",
// //     top: "0",
// //     left: "-100%",
// //     width: "100%",
// //     height: "100%",
// //     background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
// //     transition: "left 0.5s ease"
// //   },
// //   loadingSpinner: {
// //     width: "20px",
// //     height: "20px",
// //     border: "2px solid rgba(255,255,255,0.3)",
// //     borderTop: "2px solid #FFFFFF",
// //     borderRadius: "50%",
// //     animation: "spin 1s linear infinite",
// //     margin: "0 auto"
// //   },
// //   footer: {
// //     textAlign: "center",
// //     marginTop: "30px",
// //     paddingTop: "25px",
// //     borderTop: "1px solid #ccc" // Light gray border from the image
// //   },
// //   footerText: {
// //     color: "#666", // Darker text from the image
// //     fontSize: "12px",
// //     margin: "0"
// //   },
// //   link: {
// //     color: "#3F51B5", // Blue link color from the image
// //     textDecoration: "none",
// //     fontWeight: "500",
// //     transition: "all 0.3s ease",
// //     position: "relative"
// //   },
// //   linkHover: {
// //     color: "#2196F3" // Lighter blue on hover
// //   }
// // };

// // export default LoginPage;










// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSignInHovered, setIsSignInHovered] = useState(false);
//   const [activeInput, setActiveInput] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const [isEyeHovered, setIsEyeHovered] = useState(false);
//   // const [isForgotPasswordHovered, setIsForgotPasswordHovered] = useState(false); // Not needed as per image
//   const [isGetStartedHovered, setIsGetStartedHovered] = useState(false); // State for get started link hover

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     // Simulate API call with a delay
//     await new Promise(resolve => setTimeout(resolve, 1500));

//     const userData = {
//       name: email.split("@")[0],
//       email,
//       avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split("@")[0])}&background=3B82F6&color=fff`
//     };

//     login(userData);
//     navigate("/for-you"); // Redirect to a protected route after login
//     setIsLoading(false);
//   };

//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword);
//   };

//   const isFormValid = email && password;

//   // SVG Icons (keeping for completeness, but you can put them in a separate file if many)
//   const EmailIcon = () => (
//     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
//       <polyline points="22,6 12,13 2,6"/>
//     </svg>
//   );

//   const EyeIcon = () => (
//     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
//       <circle cx="12" cy="12" r="3"/>
//     </svg>
//   );

//   const EyeOffIcon = () => (
//     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
//       <line x1="1" y1="1" x2="23" y2="23"/>
//     </svg>
//   );

//   const LockIcon = () => (
//     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
//       <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
//     </svg>
//   );

//   return (
//     <div style={styles.container}>
//       {/* Login Card */}
//       <div style={styles.card}>
//         <div style={styles.cardGlow} />

//         {/* Logo Section */}
//         <div style={styles.logo}>
//           <h1 style={styles.logoText}>FLOW TRACK</h1>
//           <p style={styles.tagline}>Modern Project Managament Solution</p>
//         </div>

//         <h2 style={styles.title}>Welcome User</h2>

//         <form onSubmit={handleSubmit}>
//           {/* Email Input */}
//           <div style={styles.inputGroup}>
//             <label style={styles.label}>Email Address</label>
//             <div style={styles.inputContainer}>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 onFocus={() => setActiveInput('email')}
//                 onBlur={() => setActiveInput(null)}
//                 style={{
//                   ...styles.input,
//                   ...(activeInput === 'email' || email ? styles.inputFocus : {})
//                 }}
//                 required
//               />
//               <span style={styles.inputIcon}>
//                 <EmailIcon />
//               </span>
//             </div>
//           </div>

//           {/* Password Input */}
//           <div style={styles.inputGroup}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//               <label style={styles.label}>Password</label>
//             </div>
//             <div style={styles.inputContainer}>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 onFocus={() => setActiveInput('password')}
//                 onBlur={() => setActiveInput(null)}
//                 style={{
//                   ...styles.input,
//                   ...(activeInput === 'password' || password ? styles.inputFocus : {})
//                 }}
//                 required
//               />
//               <span style={styles.inputIcon}>
//                 <LockIcon />
//               </span>
//               <button
//                 type="button"
//                 style={{
//                   ...styles.eyeIcon,
//                   ...(isEyeHovered ? styles.eyeIconHover : {})
//                 }}
//                 onClick={togglePasswordVisibility}
//                 onMouseEnter={() => setIsEyeHovered(true)}
//                 onMouseLeave={() => setIsEyeHovered(false)}
//                 title={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//               </button>
//             </div>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             style={{
//               ...styles.button,
//               ...(isFormValid && !isLoading && isSignInHovered ? styles.buttonHover : {}),
//               ...(!isFormValid || isLoading ? styles.buttonDisabled : {})
//             }}
//             disabled={!isFormValid || isLoading}
//             onMouseEnter={() => setIsSignInHovered(true)}
//             onMouseLeave={() => setIsSignInHovered(false)}
//           >
//             {isLoading ? (
//               <div style={styles.loadingSpinner}></div>
//             ) : (
//               <>
//                 Sign In
//                 <div style={{
//                   ...styles.buttonGlow,
//                   left: isSignInHovered ? '100%' : '-100%'
//                 }} />
//               </>
//             )}
//           </button>
//         </form>

//         {/* Footer */}
//         <div style={styles.footer}>
//           <p style={styles.footerText}>
//             New to Flow Track?{" "}
//             <a
//               href="#"
//               onClick={() => navigate("/register")} // Link to the registration page
//               style={{
//                 ...styles.link,
//                 ...(isGetStartedHovered ? styles.linkHover : {})
//               }}
//               onMouseEnter={() => setIsGetStartedHovered(true)}
//               onMouseLeave={() => setIsGetStartedHovered(false)}
//             >
//               Get started
//             </a>
//           </p>
//           <p style={{ ...styles.footerText, marginTop: "10px" }}>
//             © 2025 Vunathi Technologies Pvt Ltd
//           </p>
//         </div>
//       </div>

//       {/* CSS Animations */}
//       <style>
//         {`
//           /* Removed floating particles as they are not in the provided image */

//           @keyframes slideUp {
//             0% {
//               opacity: 0;
//               transform: translateY(30px);
//             }
//             100% {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }

//           @keyframes fadeIn {
//             0% {
//               opacity: 0;
//               transform: scale(0.9);
//             }
//             100% {
//               opacity: 1;
//               transform: scale(1);
//             }
//           }

//           @keyframes glow {
//             0%, 100% {
//               opacity: 0.5;
//             }
//             50% {
//               opacity: 1;
//             }
//           }

//           @keyframes spin {
//             0% { transform: rotate(0deg); }
//             100% { transform: rotate(360deg); }
//           }

//           /* General reset for input focus to ensure custom styles take precedence */
//           input:focus {
//             outline: none;
//           }

//           /* Applying styles from the image */
//           body {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     minHeight: "100vh",
//     backgroundColor: "#2196F3", // Solid blue background from the image
//     padding: "20px",
//     fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
//     position: "relative",
//     overflow: "hidden"
//   },
//   card: {
//     backgroundColor: "#E0F2F7", // Light blue card background from the image
//     padding: "50px 40px",
//     borderRadius: "20px",
//     boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.2)`, // Adjusted shadow
//     width: "100%",
//     maxWidth: "420px",
//     border: "none", // No border as in the image
//     position: "relative",
//     zIndex: 10,
//     animation: "slideUp 0.8s ease-out"
//   },
//   cardGlow: { // Keeping glow but it might not be visible with solid background
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     height: "1px",
//     background: "linear-gradient(90deg, transparent, #3B82F6, transparent)",
//     animation: "glow 3s ease-in-out infinite"
//   },
//   logo: {
//     textAlign: "center",
//     marginBottom: "40px",
//     animation: "fadeIn 1s ease-out"
//   },
//   logoText: {
//     fontSize: "42px",
//     fontWeight: "800",
//     color: "#333", // Darker text for Flow Track from the image
//     margin: "0",
//     letterSpacing: "-0.02em"
//   },
//   tagline: {
//     textAlign: "center",
//     color: "#666", // Darker text for tagline from the image
//     fontSize: "14px",
//     marginTop: "8px",
//     fontWeight: "400",
//     letterSpacing: "0.02em"
//   },
//   title: {
//     textAlign: "center",
//     marginBottom: "35px",
//     fontSize: "28px",
//     fontWeight: "700",
//     color: "#333", // Darker text for Welcome User from the image
//     marginTop: "0"
//   },
//   inputGroup: {
//     marginBottom: "25px",
//     position: "relative"
//   },
//   label: {
//     display: "block",
//     marginBottom: "8px",
//     fontSize: "14px",
//     fontWeight: "600",
//     color: "#333", // Darker label text from the image
//     transition: "all 0.3s ease"
//   },
//   inputContainer: {
//     position: "relative",
//     transition: "all 0.3s ease"
//   },
//   input: {
//     width: "100%",
//     padding: "16px 50px 16px 20px",
//     borderRadius: "12px",
//     border: "1px solid #ccc", // Light gray border from the image
//     fontSize: "15px",
//     color: "#333", // Darker text for input from the image
//     backgroundColor: "#fff", // White background from the image
//     transition: "all 0.3s ease",
//     boxSizing: "border-box",
//     fontFamily: "inherit"
//   },
//   inputFocus: {
//     borderColor: "#2196F3", // Blue border on focus
//     boxShadow: "0 0 0 3px rgba(33, 150, 243, 0.3)", // Blue shadow on focus
//     transform: "none" // No transform on focus as in the image
//   },
//   inputIcon: {
//     position: "absolute",
//     right: "15px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     color: "#666", // Darker icon color from the image
//     transition: "all 0.3s ease",
//     fontSize: "18px",
//     width: "20px",
//     height: "20px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center"
//   },
//   eyeIcon: {
//     position: "absolute",
//     right: "15px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     color: "#666", // Darker icon color
//     transition: "all 0.3s ease",
//     cursor: "pointer",
//     fontSize: "18px",
//     background: "none",
//     border: "none",
//     padding: "5px",
//     borderRadius: "4px",
//     width: "20px",
//     height: "20px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center"
//   },
//   eyeIconHover: {
//     backgroundColor: "rgba(0, 0, 0, 0.05)", // Slightly darker background on hover
//     color: "#2196F3" // Blue on hover
//   },
//   button: {
//     width: "100%",
//     padding: "16px",
//     border: "none",
//     borderRadius: "12px",
//     backgroundColor: "#3F51B5", // Solid blue button from the image
//     color: "#FFFFFF",
//     fontWeight: "600",
//     fontSize: "15px",
//     cursor: "pointer",
//     transition: "all 0.3s ease",
//     position: "relative",
//     overflow: "hidden",
//     boxShadow: "0 4px 15px rgba(63, 81, 181, 0.3)" // Shadow adjusted to button color
//   },
//   buttonHover: {
//     transform: "translateY(-3px)",
//     boxShadow: "0 8px 25px rgba(63, 81, 181, 0.4)" // Shadow adjusted to button color
//   },
//   buttonDisabled: {
//     opacity: "0.6",
//     cursor: "not-allowed",
//     transform: "none"
//   },
//   buttonGlow: {
//     position: "absolute",
//     top: "0",
//     left: "-100%",
//     width: "100%",
//     height: "100%",
//     background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
//     transition: "left 0.5s ease"
//   },
//   loadingSpinner: {
//     width: "20px",
//     height: "20px",
//     border: "2px solid rgba(255,255,255,0.3)",
//     borderTop: "2px solid #FFFFFF",
//     borderRadius: "50%",
//     animation: "spin 1s linear infinite",
//     margin: "0 auto"
//   },
//   footer: {
//     textAlign: "center",
//     marginTop: "30px",
//     paddingTop: "25px",
//     borderTop: "1px solid #ccc" // Light gray border from the image
//   },
//   footerText: {
//     color: "#666", // Darker text from the image
//     fontSize: "12px",
//     margin: "0"
//   },
//   link: {
//     color: "#3F51B5", // Blue link color from the image
//     textDecoration: "none",
//     fontWeight: "500",
//     transition: "all 0.3s ease",
//     position: "relative"
//   },
//   linkHover: {
//     color: "#2196F3" // Lighter blue on hover
//   }
// };
// export default LoginPage;














// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// function LoginPage() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     console.log('Login Data:', { email, password });
//     alert('Login successful! Redirecting to dashboard...');
//     navigate('/dashboard');
//   };

//   const styles = {
//     loginContainer: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '100vh',
//       background: '#2196F3',
//       fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     backgroundAnimation: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       background: `
//         radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
//         radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
//         radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
//       `,
//     },
//     loginCard: {
//       display: 'flex',
//       backgroundColor: 'rgba(255, 255, 255, 0.95)',
//       backdropFilter: 'blur(20px)',
//       borderRadius: '24px',
//       boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
//       overflow: 'hidden',
//       width: '1000px',
//       maxWidth: '90%',
//       minHeight: '600px',
//       border: '1px solid rgba(255, 255, 255, 0.2)',
//     },
//     loginFormSection: {
//       flex: 1,
//       padding: '50px',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//     },
//     graphicSection: {
//       flex: 1,
//       background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//       alignItems: 'center',
//       padding: '40px',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     heading: {
//       fontSize: '2.8em',
//       color: 'transparent',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       WebkitBackgroundClip: 'text',
//       backgroundClip: 'text',
//       marginBottom: '40px',
//       fontWeight: '700',
//       textAlign: 'center',
//     },
//     form: {
//       width: '100%',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '24px',
//     },
//     inputGroup: {
//       position: 'relative',
//     },
//     input: {
//       padding: '18px 20px 18px 60px',
//       border: '2px solid rgba(226, 232, 240, 0.8)',
//       borderRadius: '16px',
//       fontSize: '1em',
//       width: '100%',
//       boxSizing: 'border-box',
//       transition: 'all 0.3s ease',
//       backgroundColor: 'rgba(248, 250, 252, 0.8)',
//       fontWeight: '500',
//     },
//     inputIcon: {
//       position: 'absolute',
//       left: '20px',
//       top: '50%',
//       transform: 'translateY(-50%)',
//       width: '24px',
//       height: '24px',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       borderRadius: '8px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       color: 'white',
//       fontSize: '14px',
//       fontWeight: 'bold',
//     },
//     button: {
//       background: '#4e54c8',
//       color: 'white',
//       padding: '18px',
//       border: 'none',
//       borderRadius: '16px',
//       fontSize: '1.1em',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       width: '100%',
//       marginTop: '10px',
//       boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     buttonHover: {
//       position: 'absolute',
//       top: '0',
//       left: '-100%',
//       width: '100%',
//       height: '100%',
//       background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
//       transition: 'left 0.5s',
//     },
//     registerLink: {
//       marginTop: '30px',
//       fontSize: '0.95em',
//       color: '#718096',
//       textAlign: 'center',
//     },
//     link: {
//       color: '#667eea',
//       textDecoration: 'none',
//       fontWeight: '600',
//     },
//     // User icon styles
//     userIconContainer: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       gap: '30px',
//     },
//     userIcon: {
//       width: '120px',
//       height: '120px',
//       borderRadius: '50%',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '48px',
//       fontWeight: 'bold',
//       color: 'white',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)',
//       transition: 'all 0.3s ease',
//     },
//     userText: {
//       fontSize: '1.5em',
//       color: '#2D3748',
//       fontWeight: '600',
//       textAlign: 'center',
//       marginTop: '20px',
//     },
//     userDescription: {
//       fontSize: '1em',
//       color: '#4A5568',
//       textAlign: 'center',
//       maxWidth: '400px',
//       lineHeight: '1.5',
//     },
//     floatingOrbs: {
//       position: 'absolute',
//       width: '100%',
//       height: '100%',
//       top: 0,
//       left: 0,
//     },
//     orb: {
//       position: 'absolute',
//       borderRadius: '50%',
//       background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
//       animation: 'float 6s ease-in-out infinite',
//     },
//   };

//   // User icon for login
//   const userIcon = {
//     icon: '👤'
//   };

//   // Floating orbs configuration
//   const orbs = [
//     { size: '120px', top: '10%', left: '10%', animationDelay: '0s' },
//     { size: '80px', top: '70%', left: '80%', animationDelay: '2s' },
//     { size: '100px', top: '20%', left: '85%', animationDelay: '4s' },
//     { size: '90px', top: '80%', left: '15%', animationDelay: '1s' },
//   ];

//   // Add CSS animation for floating orbs
//   const animationStyles = `
//     @keyframes float {
//       0%, 100% { transform: translateY(0px) rotate(0deg); }
//       50% { transform: translateY(-20px) rotate(180deg); }
//     }
//   `;

//   return (
//     <>
//       <style>{animationStyles}</style>
//       <div style={styles.loginContainer}>
//         <div style={styles.backgroundAnimation} />
        
//         <div style={styles.loginCard}>
//           <div style={styles.loginFormSection}>
//             <h2 style={styles.heading}>FLOW TRACK</h2>
//             <form onSubmit={handleLogin} style={styles.form}>
//               <div style={styles.inputGroup}>
//                 <div style={styles.inputIcon}>@</div>
//                 <input
//                   type="email"
//                   placeholder="Email Address"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#667eea';
//                     e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
//                     e.target.style.boxShadow = 'none';
//                   }}
//                 />
//               </div>
              
//               <div style={styles.inputGroup}>
//                 <div style={styles.inputIcon}>#</div>
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#667eea';
//                     e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
//                     e.target.style.boxShadow = 'none';
//                   }}
//                 />
//               </div>
              
//               <button 
//                 type="submit" 
//                 style={styles.button}
//                 onMouseOver={(e) => {
//                   e.target.style.transform = 'translateY(-3px)';
//                   e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.5)';
//                 }}
//                 onMouseOut={(e) => {
//                   e.target.style.transform = 'translateY(0)';
//                   e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
//                 }}
//               >
//                 Sign In
//                 <div style={styles.buttonHover}></div>
//               </button>
//             </form>
//             <p style={styles.registerLink}>
//               Don't have an account? <Link to="/register" style={styles.link}>Create Account</Link>
//             </p>
//           </div>
          
//           <div style={styles.graphicSection}>
//             <div style={styles.floatingOrbs}>
//               {orbs.map((orb, index) => (
//                 <div
//                   key={index}
//                   style={{
//                     ...styles.orb,
//                     width: orb.size,
//                     height: orb.size,
//                     top: orb.top,
//                     left: orb.left,
//                     animationDelay: orb.animationDelay,
//                   }}
//                 />
//               ))}
//             </div>
            
//             <div style={styles.userIconContainer}>
//               <div 
//                 style={styles.userIcon}
//                 onMouseOver={(e) => {
//                   e.currentTarget.style.transform = 'scale(1.1)';
//                   e.currentTarget.style.boxShadow = '0 25px 50px rgba(102, 126, 234, 0.6)';
//                 }}
//                 onMouseOut={(e) => {
//                   e.currentTarget.style.transform = 'scale(1)';
//                   e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.4)';
//                 }}
//               >
//                 {userIcon.icon}
//               </div>
//               <h3 style={styles.userText}>Welcome Back</h3>
//               <p style={styles.userDescription}>
//                 Sign in to access your projects, collaborate with your team, 
//                 and continue tracking your progress seamlessly.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default LoginPage;






// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// function LoginPage() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     console.log('Login Data:', { email, password });
//     // In a real app, you'd send this to an auth API
//     // For this example, we'll simulate a successful login
//     alert('Login successful! Redirecting to dashboard...');
//     navigate('/for-you'); // Redirect to /for-you after successful login
//   };

//   const styles = {
//     loginContainer: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '100vh',
//       background: '#2196F3',
//       fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     backgroundAnimation: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       background: `
//         radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
//         radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
//         radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
//       `,
//     },
//     loginCard: {
//       display: 'flex',
//       backgroundColor: 'rgba(255, 255, 255, 0.95)',
//       backdropFilter: 'blur(20px)',
//       borderRadius: '24px',
//       boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
//       overflow: 'hidden',
//       width: '1000px',
//       maxWidth: '90%',
//       minHeight: '600px',
//       border: '1px solid rgba(255, 255, 255, 0.2)',
//     },
//     loginFormSection: {
//       flex: 1,
//       padding: '50px',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//     },
//     graphicSection: {
//       flex: 1,
//       background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//       alignItems: 'center',
//       padding: '40px',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     heading: {
//       fontSize: '2.8em',
//       color: 'transparent',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       WebkitBackgroundClip: 'text',
//       backgroundClip: 'text',
//       marginBottom: '40px',
//       fontWeight: '700',
//       textAlign: 'center',
//     },
//     form: {
//       width: '100%',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '24px',
//     },
//     inputGroup: {
//       position: 'relative',
//     },
//     input: {
//       padding: '18px 20px 18px 60px',
//       border: '2px solid rgba(226, 232, 240, 0.8)',
//       borderRadius: '16px',
//       fontSize: '1em',
//       width: '100%',
//       boxSizing: 'border-box',
//       transition: 'all 0.3s ease',
//       backgroundColor: 'rgba(248, 250, 252, 0.8)',
//       fontWeight: '500',
//     },
//     inputIcon: {
//       position: 'absolute',
//       left: '20px',
//       top: '50%',
//       transform: 'translateY(-50%)',
//       width: '24px',
//       height: '24px',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       borderRadius: '8px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       color: 'white',
//       fontSize: '14px',
//       fontWeight: 'bold',
//     },
//     button: {
//       background: '#4e54c8',
//       color: 'white',
//       padding: '18px',
//       border: 'none',
//       borderRadius: '16px',
//       fontSize: '1.1em',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       width: '100%',
//       marginTop: '10px',
//       boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     buttonHover: {
//       position: 'absolute',
//       top: '0',
//       left: '-100%',
//       width: '100%',
//       height: '100%',
//       background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
//       transition: 'left 0.5s',
//     },
//     registerLink: {
//       marginTop: '30px',
//       fontSize: '0.95em',
//       color: '#718096',
//       textAlign: 'center',
//     },
//     link: {
//       color: '#667eea',
//       textDecoration: 'none',
//       fontWeight: '600',
//     },
//     // User icon styles
//     userIconContainer: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       gap: '30px',
//     },
//     userIcon: {
//       width: '120px',
//       height: '120px',
//       borderRadius: '50%',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '48px',
//       fontWeight: 'bold',
//       color: 'white',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)',
//       transition: 'all 0.3s ease',
//     },
//     userText: {
//       fontSize: '1.5em',
//       color: '#2D3748',
//       fontWeight: '600',
//       textAlign: 'center',
//       marginTop: '20px',
//     },
//     userDescription: {
//       fontSize: '1em',
//       color: '#4A5568',
//       textAlign: 'center',
//       maxWidth: '400px',
//       lineHeight: '1.5',
//     },
//     floatingOrbs: {
//       position: 'absolute',
//       width: '100%',
//       height: '100%',
//       top: 0,
//       left: 0,
//     },
//     orb: {
//       position: 'absolute',
//       borderRadius: '50%',
//       background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
//       animation: 'float 6s ease-in-out infinite',
//     },
//   };

//   // User icon for login
//   const userIcon = {
//     icon: '👤'
//   };

//   // Floating orbs configuration
//   const orbs = [
//     { size: '120px', top: '10%', left: '10%', animationDelay: '0s' },
//     { size: '80px', top: '70%', left: '80%', animationDelay: '2s' },
//     { size: '100px', top: '20%', left: '85%', animationDelay: '4s' },
//     { size: '90px', top: '80%', left: '15%', animationDelay: '1s' },
//   ];

//   // Add CSS animation for floating orbs
//   const animationStyles = `
//     @keyframes float {
//       0%, 100% { transform: translateY(0px) rotate(0deg); }
//       50% { transform: translateY(-20px) rotate(180deg); }
//     }
//   `;

//   return (
//     <>
//       <style>{animationStyles}</style>
//       <div style={styles.loginContainer}>
//         <div style={styles.backgroundAnimation} />
        
//         <div style={styles.loginCard}>
//           <div style={styles.loginFormSection}>
//             <h2 style={styles.heading}>FLOW TRACK</h2>
//             <form onSubmit={handleLogin} style={styles.form}>
//               <div style={styles.inputGroup}>
//                 <div style={styles.inputIcon}>@</div>
//                 <input
//                   type="email"
//                   placeholder="Email Address"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#667eea';
//                     e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
//                     e.target.style.boxShadow = 'none';
//                   }}
//                 />
//               </div>
              
//               <div style={styles.inputGroup}>
//                 <div style={styles.inputIcon}>#</div>
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#667eea';
//                     e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
//                     e.target.style.boxShadow = 'none';
//                   }}
//                 />
//               </div>
              
//               <button 
//                 type="submit" 
//                 style={styles.button}
//                 onMouseOver={(e) => {
//                   e.target.style.transform = 'translateY(-3px)';
//                   e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.5)';
//                 }}
//                 onMouseOut={(e) => {
//                   e.target.style.transform = 'translateY(0)';
//                   e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
//                 }}
//               >
//                 Sign In
//                 <div style={styles.buttonHover}></div>
//               </button>
//             </form>
//             <p style={styles.registerLink}>
//               Don't have an account? <Link to="/register" style={styles.link}>Create Account</Link>
//             </p>
//           </div>
          
//           <div style={styles.graphicSection}>
//             <div style={styles.floatingOrbs}>
//               {orbs.map((orb, index) => (
//                 <div
//                   key={index}
//                   style={{
//                     ...styles.orb,
//                     width: orb.size,
//                     height: orb.size,
//                     top: orb.top,
//                     left: orb.left,
//                     animationDelay: orb.animationDelay,
//                   }}
//                 />
//               ))}
//             </div>
            
//             <div style={styles.userIconContainer}>
//               <div 
//                 style={styles.userIcon}
//                 onMouseOver={(e) => {
//                   e.currentTarget.style.transform = 'scale(1.1)';
//                   e.currentTarget.style.boxShadow = '0 25px 50px rgba(102, 126, 234, 0.6)';
//                 }}
//                 onMouseOut={(e) => {
//                   e.currentTarget.style.transform = 'scale(1)';
//                   e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.4)';
//                 }}
//               >
//                 {userIcon.icon}
//               </div>
//               <h3 style={styles.userText}>Welcome Back</h3>
//               <p style={styles.userDescription}>
//                 Sign in to access your projects, collaborate with your team, 
//                 and continue tracking your progress seamlessly.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default LoginPage;







// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// function Login() { // Ensure your component name matches your file name
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault(); // Prevents default form submission (page reload)
//     console.log('Attempting login with:', { email, password }); // Check browser console for this!

//     // IMPORTANT: In a real application, you would make an API call here to authenticate.
//     // For demonstration, we're directly navigating.
//     // If you have an AuthContext, it would look more like this:
//     /*
//     try {
//       // Assuming 'login' is a function from your AuthContext that handles actual authentication
//       // await auth.login(email, password); 
//       console.log("Simulating successful login.");
//       navigate('/for-you'); // Navigate only AFTER successful authentication
//     } catch (error) {
//       console.error("Login failed:", error);
//       // Display error message to the user, e.g., setState for an error message in the UI
//     }
//     */

//     // FOR IMMEDIATE TESTING: This line directly navigates to /for-you
//     // This assumes authentication is successful for demo purposes.
//     // If you want to integrate real auth, uncomment the try/catch block above and remove this line.
//     navigate('/for-you'); 
//   };

//   const styles = {
//     loginContainer: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '100vh',
//       background: '#2196F3',
//       fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     backgroundAnimation: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       background: `
//         radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
//         radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
//         radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
//       `,
//     },
//     loginCard: {
//       display: 'flex',
//       backgroundColor: 'rgba(255, 255, 255, 0.95)',
//       backdropFilter: 'blur(20px)',
//       borderRadius: '24px',
//       boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
//       overflow: 'hidden',
//       width: '1000px',
//       maxWidth: '90%',
//       minHeight: '600px',
//       border: '1px solid rgba(255, 255, 255, 0.2)',
//     },
//     loginFormSection: {
//       flex: 1,
//       padding: '50px',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//     },
//     graphicSection: {
//       flex: 1,
//       background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//       alignItems: 'center',
//       padding: '40px',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     heading: {
//       fontSize: '2.8em',
//       color: 'transparent',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       WebkitBackgroundClip: 'text',
//       backgroundClip: 'text',
//       marginBottom: '40px',
//       fontWeight: '700',
//       textAlign: 'center',
//     },
//     form: {
//       width: '100%',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '24px',
//     },
//     inputGroup: {
//       position: 'relative',
//     },
//     input: {
//       padding: '18px 20px 18px 60px',
//       border: '2px solid rgba(226, 232, 240, 0.8)',
//       borderRadius: '16px',
//       fontSize: '1em',
//       width: '100%',
//       boxSizing: 'border-box',
//       transition: 'all 0.3s ease',
//       backgroundColor: 'rgba(248, 250, 252, 0.8)',
//       fontWeight: '500',
//     },
//     inputIcon: {
//       position: 'absolute',
//       left: '20px',
//       top: '50%',
//       transform: 'translateY(-50%)',
//       width: '24px',
//       height: '24px',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       borderRadius: '8px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       color: 'white',
//       fontSize: '14px',
//       fontWeight: 'bold',
//     },
//     button: {
//       background: '#4e54c8',
//       color: 'white',
//       padding: '18px',
//       border: 'none',
//       borderRadius: '16px',
//       fontSize: '1.1em',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       width: '100%',
//       marginTop: '10px',
//       boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
//       position: 'relative',
//       overflow: 'hidden',
//     },
//     buttonHover: {
//       position: 'absolute',
//       top: '0',
//       left: '-100%',
//       width: '100%',
//       height: '100%',
//       background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
//       transition: 'left 0.5s',
//     },
//     registerLink: {
//       marginTop: '30px',
//       fontSize: '0.95em',
//       color: '#718096',
//       textAlign: 'center',
//     },
//     link: {
//       color: '#667eea',
//       textDecoration: 'none',
//       fontWeight: '600',
//     },
//     userIconContainer: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       gap: '30px',
//     },
//     userIcon: {
//       width: '120px',
//       height: '120px',
//       borderRadius: '50%',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '48px',
//       fontWeight: 'bold',
//       color: 'white',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)',
//       transition: 'all 0.3s ease',
//     },
//     userText: {
//       fontSize: '1.5em',
//       color: '#2D3748',
//       fontWeight: '600',
//       textAlign: 'center',
//       marginTop: '20px',
//     },
//     userDescription: {
//       fontSize: '1em',
//       color: '#4A5568',
//       textAlign: 'center',
//       maxWidth: '400px',
//       lineHeight: '1.5',
//     },
//     floatingOrbs: {
//       position: 'absolute',
//       width: '100%',
//       height: '100%',
//       top: 0,
//       left: 0,
//     },
//     orb: {
//       position: 'absolute',
//       borderRadius: '50%',
//       background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
//       animation: 'float 6s ease-in-out infinite',
//     },
//   };

//   const userIcon = {
//     icon: '👤'
//   };

//   const orbs = [
//     { size: '120px', top: '10%', left: '10%', animationDelay: '0s' },
//     { size: '80px', top: '70%', left: '80%', animationDelay: '2s' },
//     { size: '100px', top: '20%', left: '85%', animationDelay: '4s' },
//     { size: '90px', top: '80%', left: '15%', animationDelay: '1s' },
//   ];

//   const animationStyles = `
//     @keyframes float {
//       0%, 100% { transform: translateY(0px) rotate(0deg); }
//       50% { transform: translateY(-20px) rotate(180deg); }
//     }
//   `;

//   return (
//     <>
//       <style>{animationStyles}</style>
//       <div style={styles.loginContainer}>
//         <div style={styles.backgroundAnimation} />
        
//         <div style={styles.loginCard}>
//           <div style={styles.loginFormSection}>
//             <h2 style={styles.heading}>FLOW TRACK</h2>
//             <form onSubmit={handleLogin} style={styles.form}>
//               <div style={styles.inputGroup}>
//                 <div style={styles.inputIcon}>@</div>
//                 <input
//                   type="email"
//                   placeholder="Email Address"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#667eea';
//                     e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
//                     e.target.style.boxShadow = 'none';
//                   }}
//                 />
//               </div>
              
//               <div style={styles.inputGroup}>
//                 <div style={styles.inputIcon}>#</div>
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   style={styles.input}
//                   onFocus={(e) => {
//                     e.target.style.borderColor = '#667eea';
//                     e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
//                   }}
//                   onBlur={(e) => {
//                     e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
//                     e.target.style.boxShadow = 'none';
//                   }}
//                 />
//               </div>
              
//               <button 
//                 type="submit" 
//                 style={styles.button}
//                 onMouseOver={(e) => {
//                   e.target.style.transform = 'translateY(-3px)';
//                   e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.5)';
//                 }}
//                 onMouseOut={(e) => {
//                   e.target.style.transform = 'translateY(0)';
//                   e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
//                 }}
//               >
//                 Sign In
//                 <div style={styles.buttonHover}></div>
//               </button>
//             </form>
//             <p style={styles.registerLink}>
//               Don't have an account? <Link to="/register" style={styles.link}>Create Account</Link>
//             </p>
//           </div>
          
//           <div style={styles.graphicSection}>
//             <div style={styles.floatingOrbs}>
//               {orbs.map((orb, index) => (
//                 <div
//                   key={index}
//                   style={{
//                     ...styles.orb,
//                     width: orb.size,
//                     height: orb.size,
//                     top: orb.top,
//                     left: orb.left,
//                     animationDelay: orb.animationDelay,
//                   }}
//                 />
//               ))}
//             </div>
            
//             <div style={styles.userIconContainer}>
//               <div 
//                 style={styles.userIcon}
//                 onMouseOver={(e) => {
//                   e.currentTarget.style.transform = 'scale(1.1)';
//                   e.currentTarget.style.boxShadow = '0 25px 50px rgba(102, 126, 234, 0.6)';
//                 }}
//                 onMouseOut={(e) => {
//                   e.currentTarget.style.transform = 'scale(1)';
//                   e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.4)';
//                 }}
//               >
//                 {userIcon.icon}
//               </div>
//               <h3 style={styles.userText}>Welcome Back</h3>
//               <p style={styles.userDescription}>
//                 Sign in to access your projects, collaborate with your team, 
//                 and continue tracking your progress seamlessly.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Login;




import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // Import useAuth hook

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State to hold error messages
  const { login, loading } = useAuth(); // Get the login function and loading state from AuthContext
  const navigate = useNavigate();

  const handleLogin = async (e) => { // Make the function async
    e.preventDefault(); // Prevents default form submission (page reload)
    setError(''); // Clear any previous error messages

    try {
      // Call the login function from AuthContext
      await login(email, password); 
      console.log("Login successful. Navigating to /for-you.");
      navigate('/for-you'); // Navigate only AFTER successful authentication
    } catch (err) {
      console.error("Login failed:", err);
      // Display error message to the user from the thrown error
      setError(err.message || 'Failed to log in. Please check your credentials.');
    }
  };

  const styles = {
    loginContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#2196F3',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
      position: 'relative',
      overflow: 'hidden',
    },
    backgroundAnimation: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `
        radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
      `,
    },
    loginCard: {
      display: 'flex',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '24px',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
      overflow: 'hidden',
      width: '1000px',
      maxWidth: '90%',
      minHeight: '600px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    loginFormSection: {
      flex: 1,
      padding: '50px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    graphicSection: {
      flex: 1,
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px',
      position: 'relative',
      overflow: 'hidden',
    },
    heading: {
      fontSize: '2.8em',
      color: 'transparent',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      marginBottom: '40px',
      fontWeight: '700',
      textAlign: 'center',
    },
    form: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    inputGroup: {
      position: 'relative',
    },
    input: {
      padding: '18px 20px 18px 60px',
      border: '2px solid rgba(226, 232, 240, 0.8)',
      borderRadius: '16px',
      fontSize: '1em',
      width: '100%',
      boxSizing: 'border-box',
      transition: 'all 0.3s ease',
      backgroundColor: 'rgba(248, 250, 252, 0.8)',
      fontWeight: '500',
    },
    inputIcon: {
      position: 'absolute',
      left: '20px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '24px',
      height: '24px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '14px',
      fontWeight: 'bold',
    },
    button: {
      background: '#4e54c8',
      color: 'white',
      padding: '18px',
      border: 'none',
      borderRadius: '16px',
      fontSize: '1.1em',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      width: '100%',
      marginTop: '10px',
      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
      position: 'relative',
      overflow: 'hidden',
    },
    buttonHover: {
      position: 'absolute',
      top: '0',
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
      transition: 'left 0.5s',
    },
    registerLink: {
      marginTop: '30px',
      fontSize: '0.95em',
      color: '#718096',
      textAlign: 'center',
    },
    link: {
      color: '#667eea',
      textDecoration: 'none',
      fontWeight: '600',
    },
    userIconContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '30px',
    },
    userIcon: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '48px',
      fontWeight: 'bold',
      color: 'white',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)',
      transition: 'all 0.3s ease',
    },
    userText: {
      fontSize: '1.5em',
      color: '#2D3748',
      fontWeight: '600',
      textAlign: 'center',
      marginTop: '20px',
    },
    userDescription: {
      fontSize: '1em',
      color: '#4A5568',
      textAlign: 'center',
      maxWidth: '400px',
      lineHeight: '1.5',
    },
    floatingOrbs: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
    },
    orb: {
      position: 'absolute',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
      animation: 'float 6s ease-in-out infinite',
    },
    errorMessage: {
        color: '#ff4d4f', // A clear error color
        textAlign: 'center',
        marginTop: '15px',
        fontWeight: '500',
        fontSize: '0.95em',
    }
  };

  const userIcon = {
    icon: '👤'
  };

  const orbs = [
    { size: '120px', top: '10%', left: '10%', animationDelay: '0s' },
    { size: '80px', top: '70%', left: '80%', animationDelay: '2s' },
    { size: '100px', top: '20%', left: '85%', animationDelay: '4s' },
    { size: '90px', top: '80%', left: '15%', animationDelay: '1s' },
  ];

  const animationStyles = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(180deg); }
    }
  `;

  return (
    <>
      <style>{animationStyles}</style>
      <div style={styles.loginContainer}>
        <div style={styles.backgroundAnimation} />
        
        <div style={styles.loginCard}>
          <div style={styles.loginFormSection}>
            <h2 style={styles.heading}>FLOW TRACK</h2>
            <form onSubmit={handleLogin} style={styles.form}>
              <div style={styles.inputGroup}>
                <div style={styles.inputIcon}>@</div>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={styles.input}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
              
              <div style={styles.inputGroup}>
                <div style={styles.inputIcon}>#</div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={styles.input}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(226, 232, 240, 0.8)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
              
              <button 
                type="submit" 
                style={styles.button}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.5)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                }}
                disabled={loading} // Disable button while login is in progress
              >
                {loading ? 'Signing In...' : 'Sign In'} {/* Dynamic text based on loading state */}
                <div style={styles.buttonHover}></div>
              </button>
              {error && <p style={styles.errorMessage}>{error}</p>} {/* Display error message */}
            </form>
            <p style={styles.registerLink}>
              Don't have an account? <Link to="/register" style={styles.link}>Create Account</Link>
            </p>
          </div>
          
          <div style={styles.graphicSection}>
            <div style={styles.floatingOrbs}>
              {orbs.map((orb, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.orb,
                    width: orb.size,
                    height: orb.size,
                    top: orb.top,
                    left: orb.left,
                    animationDelay: orb.animationDelay,
                  }}
                />
              ))}
            </div>
            
            <div style={styles.userIconContainer}>
              <div 
                style={styles.userIcon}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.boxShadow = '0 25px 50px rgba(102, 126, 234, 0.6)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.4)';
                }}
              >
                {userIcon.icon}
              </div>
              <h3 style={styles.userText}>Welcome Back</h3>
              <p style={styles.userDescription}>
                Sign in to access your projects, collaborate with your team, 
                and continue tracking your progress seamlessly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;

