// ok 


// import React, { useEffect, useState } from 'react';
// import { listUsers, addUser, updateUser, deleteUser } from '../../services/mockApi';
// import { v4 as uuidv4 } from 'uuid';
// import {
//   FiUserPlus, FiEdit2, FiTrash2, FiCheck, FiX, FiSearch,
//   FiPlus, FiMinus
// } from 'react-icons/fi';

// const ROLES_KEY = 'user-management-roles';
// const DEPARTMENTS_KEY = 'user-management-departments';

// const defaultRoles = [
//   'Admin', 'Manager', 'Developer', 'Reporter',
//   'Senior Associate Developer', 'Associate Developer', 'HR', 'Administrator'
// ];
// const defaultDepartments = [
//   'Engineering', 'Sales', 'HR', 'Marketing',
//   'Frontend', 'Backend', 'Middleware', 'AIML',
//   'DevOps', 'Testing', 'Flowtrack', 'Network', 'Administrator'
// ];

// function getStored(key, fallback) {
//   const saved = localStorage.getItem(key);
//   try {
//     return saved ? JSON.parse(saved) : fallback;
//   } catch {
//     return fallback;
//   }
// }
// function setStored(key, value) {
//   localStorage.setItem(key, JSON.stringify(value));
// }

// export default function Users() {
//   const defaultNewUser = {
//     firstName: '',
//     lastName: '',
//     email: '',
//     role: 'Developer',
//     department: 'Engineering',
//     active: true,
//     language: 'English',
//     mobileNumber: '',
//     passwordResetNeeded: false,
//     profileFile: null,
//   };

//   const [users, setUsers] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [error, setError] = useState(null);
//   const [roles, setRoles] = useState(() => getStored(ROLES_KEY, defaultRoles));
//   const [departments, setDepartments] = useState(() => getStored(DEPARTMENTS_KEY, defaultDepartments));
//   const [showRoleModal, setShowRoleModal] = useState(false);
//   const [showDepartmentModal, setShowDepartmentModal] = useState(false);
//   const [roleInput, setRoleInput] = useState('');
//   const [departmentInput, setDepartmentInput] = useState('');
//   const [roleToDelete, setRoleToDelete] = useState('');
//   const [departmentToDelete, setDepartmentToDelete] = useState('');

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const data = await listUsers();
//         setUsers(data);
//       } catch (err) {
//         console.error('Failed to load users:', err);
//         setError('Failed to load users');
//       }
//     };
//     fetchUsers();
//   }, []);

//   useEffect(() => { setStored(ROLES_KEY, roles); }, [roles]);
//   useEffect(() => { setStored(DEPARTMENTS_KEY, departments); }, [departments]);

//   const remove = async (id) => {
//     try {
//       await deleteUser(id);
//       const updatedUsers = await listUsers();
//       setUsers(updatedUsers);
//       setError(null);
//     } catch (err) {
//       console.error('Failed to delete user:', err);
//       setError('User not found or failed to delete');
//     }
//   };

//   const filteredUsers = users.filter(user => {
//     const searchLower = searchTerm.toLowerCase();
//     return (
//       (user.name && user.name.toLowerCase().includes(searchLower)) ||
//       (user.firstName && user.firstName.toLowerCase().includes(searchLower)) ||
//       (user.lastName && user.lastName.toLowerCase().includes(searchLower)) ||
//       (user.email && user.email.toLowerCase().includes(searchLower)) ||
//       (user.role && user.role.toLowerCase().includes(searchLower)) ||
//       (user.department && user.department.toLowerCase().includes(searchLower))
//     );
//   });

//   return (
//     <div
//       style={{
//         minHeight: '100vh',
//         background: '#e5f8fc',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center'
//       }}
//     >
//       <div style={{
//         maxWidth: '880px',
//         width: '98%',
//         margin: 'auto',
//         padding: '32px',
//         borderRadius: '14px',
//         background: '#fff',
//         boxShadow: '0 4px 25px rgba(0,0,0,0.07)',
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center'
//       }}>
//         {/* Header */}
//         <div style={{ textAlign: 'center', marginBottom: 32 }}>
//           <h1 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: 8 }}>
//             User Management System <span role="img" aria-label="manager">🧑‍💼</span>
//           </h1>
//           <p style={{ fontSize: '1.02rem', color: '#566', opacity: 0.85 }}>
//             Manage your team members, roles, and administrative settings.
//           </p>
//           {error && <p style={{
//             color: '#e53e3e', background: '#fed7d7', padding: '9px 17px',
//             borderRadius: '9px', marginTop: 17, display: 'inline-block', fontWeight: 500
//           }}>{error}</p>}
//         </div>
//         {/* USERS TABLE */}
//         <div style={{ width: '100%' }}>
//           <div style={{ marginBottom: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//             <h2 style={{
//               fontWeight: 700,
//               fontSize: '1.28rem',
//               marginBottom: 0
//             }}>
//               Team Members ({filteredUsers.length})
//             </h2>
//           </div>
//           <div style={{ marginBottom: 20, maxWidth: 330 }}>
//             <div style={{ position: 'relative' }}>
//               <FiSearch style={{
//                 position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#a0aec0'
//               }} />
//               <input
//                 type="text"
//                 placeholder="Search users..."
//                 value={searchTerm}
//                 onChange={e => setSearchTerm(e.target.value)}
//                 style={{
//                   padding: '13px 17px 13px 40px',
//                   border: '2px solid #e2e8f0',
//                   borderRadius: '10px',
//                   fontSize: '1rem',
//                   width: '100%',
//                   boxSizing: 'border-box'
//                 }}
//               />
//             </div>
//           </div>
//           <div style={{ borderRadius: '9px', background: '#f8fbfd', boxShadow: '0 2px 6px rgba(0,0,0,.05)' }}>
//             <table style={{
//               width: '100%',
//               borderCollapse: 'collapse',
//               tableLayout: 'auto',
//               background: '#f8fbfd'
//             }}>
//               <thead>
//                 <tr>
//                   <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 600, color: '#455', borderBottom: '2px solid #e2e8f0' }}>Name</th>
//                   <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 600, color: '#455', borderBottom: '2px solid #e2e8f0' }}>Email</th>
//                   <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 600, color: '#455', borderBottom: '2px solid #e2e8f0' }}>Department</th>
//                   <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 600, color: '#455', borderBottom: '2px solid #e2e8f0' }}>Role</th>
//                   <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 600, color: '#455', borderBottom: '2px solid #e2e8f0' }}>Active</th>
//                   <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 600, color: '#455', borderBottom: '2px solid #e2e8f0' }}>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredUsers.map(u => (
//                   <tr key={u.id}>
//                     <td>
//                       <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
//                         <div style={{
//                           width: '32px',
//                           height: '32px',
//                           borderRadius: '50%',
//                           background: '#4e54c8',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           color: '#fff',
//                           fontWeight: 600,
//                           fontSize: '1.03rem'
//                         }}>{u.firstName ? u.firstName.charAt(0) : (u.name ? u.name.charAt(0) : 'U')}</div>
//                         <span style={{ fontWeight: 500 }}>{u.firstName || u.name} {u.lastName}</span>
//                       </div>
//                     </td>
//                     <td style={{ fontWeight: 500 }}>{u.email}</td>
//                     <td>
//                       <span style={{
//                         padding: '5px 12px',
//                         borderRadius: '20px',
//                         fontSize: '0.94rem',
//                         fontWeight: 500,
//                         background: u.department === 'HR'
//                           ? '#fff0f5'
//                           : u.department === 'Engineering'
//                             ? '#c6f6d5'
//                             : u.department === 'Sales'
//                               ? '#bee3f8'
//                               : '#f7fafc',
//                         color: u.department === 'HR'
//                           ? '#d53f8c'
//                           : u.department === 'Engineering'
//                             ? '#276749'
//                             : u.department === 'Sales'
//                               ? '#2c5282'
//                               : '#4a5568',
//                         whiteSpace: 'nowrap'
//                       }}>
//                         {u.department}
//                       </span>
//                     </td>
//                     <td>
//                       <span style={{
//                         padding: '5px 12px',
//                         borderRadius: '20px',
//                         fontSize: '0.94rem',
//                         fontWeight: 500,
//                         background: u.role === 'Admin'
//                           ? '#fed7d7'
//                           : u.role === 'Manager'
//                             ? '#feebc8'
//                             : u.role === 'Developer'
//                               ? '#c6f6d5'
//                               : '#f7fafc',
//                         color: u.role === 'Admin'
//                           ? '#c53030'
//                           : u.role === 'Manager'
//                             ? '#d69e2e'
//                             : u.role === 'Developer'
//                               ? '#276749'
//                               : '#4a5568',
//                         whiteSpace: 'nowrap'
//                       }}>
//                         {u.role}
//                       </span>
//                     </td>
//                     <td>
//                       <span style={{
//                         height: '10px', width: '10px', borderRadius: '50%',
//                         display: 'inline-block',
//                         marginRight: '5px',
//                         backgroundColor: u.active ? '#48bb78' : '#e53e3e'
//                       }}></span>
//                     </td>
//                     <td>
//                       <div style={{ display: 'flex', gap: '8px' }}>
//                         {/* Edit icon shown but with no action */}
//                         <button
//                           style={{ padding: '8px', border: 'none', borderRadius: '8px', background: '#e6fffa', color: '#234e52', cursor: 'default' }}
//                           title="Edit (disabled)"
//                           onClick={e => e.preventDefault()}
//                         >
//                           <FiEdit2 />
//                         </button>
//                         <button onClick={() => remove(u.id)} style={{ padding: '8px', border: 'none', borderRadius: '8px', background: '#fed7d7', color: '#c53030', cursor: 'pointer' }} title="Delete">
//                           <FiTrash2 />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {filteredUsers.length === 0 && (
//               <div style={{ textAlign: 'center', padding: '40px', color: '#a0aec0', fontStyle: 'italic' }}>
//                 <p>No users found{searchTerm && ` matching "${searchTerm}"`}</p>
//               </div>
//             )}
//           </div>
//         </div>
//         {/* MODALS */}
//         {showRoleModal && (
//           <div style={{
//             position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
//             background: 'rgba(0,0,0,.15)', zIndex: 1100, display: 'flex',
//             justifyContent: 'center', alignItems: 'center'
//           }}>
//             <div style={{
//               background: '#fff', borderRadius: '12px', padding: '30px 35px',
//               boxShadow: '0 8px 32px rgba(0,0,0,.15)', minWidth: '350px', maxWidth: '95vw',
//               fontSize: '1.03rem', color: '#2d3748'
//             }}>
//               <h3 style={{ marginTop: 0, fontSize: '1.18em', marginBottom: '0.9em' }}>Edit Roles</h3>
//               <div style={{ marginBottom: 12 }}>
//                 <input type="text"
//                   placeholder="Add new role"
//                   style={{ padding: '12px 16px', border: '2px solid #e2e8f0', borderRadius: '10px', marginBottom: 6, fontSize: '1rem', width: '100%' }}
//                   value={roleInput}
//                   onChange={e => setRoleInput(e.target.value)}
//                   onKeyDown={e => e.key === 'Enter' && addRole()}
//                 />
//                 <button onClick={addRole} style={{
//                   marginTop: 8, fontSize: '1rem', padding: '14px', background: '#4e54c8', color: 'white',
//                   border: 'none', borderRadius: '10px', fontWeight: 600, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'
//                 }}>Add</button>
//               </div>
//               <div>
//                 {roles.map(r => (
//                   <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
//                     <span>{r}</span>
//                     <FiMinus style={{ cursor: 'pointer', color: '#e53e3e' }}
//                       title="Delete role"
//                       onClick={() => setRoleToDelete(r)}
//                     />
//                     {roleToDelete === r && (
//                       <span style={{ marginLeft: 6 }}>
//                         Delete?
//                         <button style={{ padding: '8px', border: 'none', borderRadius: '8px', background: '#fed7d7', color: '#c53030', fontSize: '0.9rem', marginLeft: 3 }} onClick={() => deleteRole(r)}>Yes</button>
//                         <button style={{ padding: '8px', border: 'none', borderRadius: '8px', background: '#fed7d7', color: '#c53030', fontSize: '0.9rem', marginLeft: 3 }} onClick={() => setRoleToDelete('')}>No</button>
//                       </span>
//                     )}
//                   </div>
//                 ))}
//               </div>
//               <button style={{ marginTop: 16, padding: '8px', border: 'none', borderRadius: '8px', background: '#fed7d7', color: '#c53030' }} onClick={closeRoleModal}>Close</button>
//             </div>
//           </div>
//         )}
//         {showDepartmentModal && (
//           <div style={{
//             position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
//             background: 'rgba(0,0,0,.15)', zIndex: 1100, display: 'flex',
//             justifyContent: 'center', alignItems: 'center'
//           }}>
//             <div style={{
//               background: '#fff', borderRadius: '12px', padding: '30px 35px',
//               boxShadow: '0 8px 32px rgba(0,0,0,.15)', minWidth: '350px', maxWidth: '95vw',
//               fontSize: '1.03rem', color: '#2d3748'
//             }}>
//               <h3 style={{ marginTop: 0, fontSize: '1.18em', marginBottom: '0.9em' }}>Edit Departments</h3>
//               <div style={{ marginBottom: 12 }}>
//                 <input type="text"
//                   placeholder="Add new department"
//                   style={{ padding: '12px 16px', border: '2px solid #e2e8f0', borderRadius: '10px', marginBottom: 6, fontSize: '1rem', width: '100%' }}
//                   value={departmentInput}
//                   onChange={e => setDepartmentInput(e.target.value)}
//                   onKeyDown={e => e.key === 'Enter' && addDepartment()}
//                 />
//                 <button onClick={addDepartment} style={{
//                   marginTop: 8, fontSize: '1rem', padding: '14px', background: '#4e54c8', color: 'white',
//                   border: 'none', borderRadius: '10px', fontWeight: 600, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'
//                 }}>Add</button>
//               </div>
//               <div>
//                 {departments.map(d => (
//                   <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
//                     <span>{d}</span>
//                     <FiMinus style={{ cursor: 'pointer', color: '#e53e3e' }}
//                       title="Delete department"
//                       onClick={() => setDepartmentToDelete(d)}
//                     />
//                     {departmentToDelete === d && (
//                       <span style={{ marginLeft: 6 }}>
//                         Delete?
//                         <button style={{ padding: '8px', border: 'none', borderRadius: '8px', background: '#fed7d7', color: '#c53030', fontSize: '0.9rem', marginLeft: 3 }} onClick={() => deleteDepartment(d)}>Yes</button>
//                         <button style={{ padding: '8px', border: 'none', borderRadius: '8px', background: '#fed7d7', color: '#c53030', fontSize: '0.9rem', marginLeft: 3 }} onClick={() => setDepartmentToDelete('')}>No</button>
//                       </span>
//                     )}
//                   </div>
//                 ))}
//               </div>
//               <button style={{ marginTop: 16, padding: '8px', border: 'none', borderRadius: '8px', background: '#fed7d7', color: '#c53030' }} onClick={closeDepartmentModal}>Close</button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }













// update 

// import React, { useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";

// import {
//   FiUserPlus,
//   FiEdit2,
//   FiTrash2,
//   FiCheck,
//   FiX,
//   FiSearch,
//   FiPlus,
//   FiMinus,
// } from "react-icons/fi";

// /* ----------------------------- CONSTANTS ----------------------------- */

// const USERS_KEY = "user-management-users";
// const ROLES_KEY = "user-management-roles";
// const DEPARTMENTS_KEY = "user-management-departments";

// // Default roles & departments
// const defaultRoles = [
//   "Associate Developer",
//   "Senior Developer",
//   "HR",
//   "Administration",
// ];

// const defaultDepartments = [
//   "Front End",
//   "Back End",
//   "Middle Ware",
//   "AI/ML",
//   "Flow Track",
//   "DevOps",
//   "Networking",
//   "Testing",
//   "HR",
//   "Marketing",
// ];

// /* ----------------------------- UTILS ----------------------------- */

// function getStored(key, fallback) {
//   const saved = localStorage.getItem(key);
//   try {
//     return saved ? JSON.parse(saved) : fallback;
//   } catch {
//     return fallback;
//   }
// }

// function setStored(key, value) {
//   localStorage.setItem(key, JSON.stringify(value));
// }

// /* =======================================================================
//    USERS COMPONENT (Frontend-Only)
// ======================================================================= */

// export default function Users() {
//   /* ----------------------------- STATES ----------------------------- */

//   const [users, setUsers] = useState(() => getStored(USERS_KEY, []));
//   const [roles, setRoles] = useState(() => getStored(ROLES_KEY, defaultRoles));
//   const [departments, setDepartments] = useState(() =>
//     getStored(DEPARTMENTS_KEY, defaultDepartments)
//   );

//   const [searchTerm, setSearchTerm] = useState("");
//   const [error, setError] = useState(null);

//   // Editing state
//   const [editingId, setEditingId] = useState(null);
//   const [editForm, setEditForm] = useState({});

//   // Modals
//   const [showRoleModal, setShowRoleModal] = useState(false);
//   const [showDepartmentModal, setShowDepartmentModal] = useState(false);
//   const [roleInput, setRoleInput] = useState("");
//   const [departmentInput, setDepartmentInput] = useState("");
//   const [roleToDelete, setRoleToDelete] = useState("");
//   const [departmentToDelete, setDepartmentToDelete] = useState("");

//   /* ----------------------------- EFFECTS ----------------------------- */

//   useEffect(() => setStored(USERS_KEY, users), [users]);
//   useEffect(() => setStored(ROLES_KEY, roles), [roles]);
//   useEffect(() => setStored(DEPARTMENTS_KEY, departments), [departments]);

//   /* ----------------------------- HELPERS ----------------------------- */

//   function getRoleColor(roleOrDepartment) {
//     const colors = {
//       admin: "role-admin",
//       manager: "role-manager",
//       developer: "role-developer",
//       reporter: "role-reporter",
//       engineering: "role-developer",
//       sales: "role-sales",
//       hr: "role-hr",
//       marketing: "role-marketing",
//       "associate developer": "role-developer",
//       "senior developer": "role-developer",
//       frontend: "role-developer",
//       backend: "role-developer",
//     };
//     return colors[roleOrDepartment?.toLowerCase()] || "";
//   }

//   /* ----------------------------- CRUD FRONTEND-ONLY ----------------------------- */

//   const startEdit = (u) => {
//     setEditingId(u.id);
//     setEditForm({ ...u });
//     setError(null);
//   };

//   const cancelEdit = () => {
//     setEditingId(null);
//     setEditForm({});
//   };

//   const saveEdit = () => {
//     if (!editForm.firstName.trim() || !editForm.email.trim()) {
//       setError("First Name and Email cannot be empty.");
//       return;
//     }

//     setUsers((prev) =>
//       prev.map((u) => (u.id === editingId ? { ...editForm } : u))
//     );

//     cancelEdit();
//   };

//   const removeUser = (id) => {
//     setUsers((prev) => prev.filter((u) => u.id !== id));
//   };

//   /* ----------------------------- DUMMY CREATE USER ----------------------------- */

//   const addDummyUser = () => {
//     const newUser = {
//       id: uuidv4(),
//       firstName: "New",
//       lastName: "User",
//       email: `user${Math.floor(Math.random() * 10000)}@example.com`,
//       department: departments[0],
//       role: roles[0],
//       ticketsIssued: 0,
//       ticketsResolved: 0,
//       active: true,
//     };

//     setUsers((prev) => [...prev, newUser]);
//   };

//   /* ----------------------------- FILTER USERS ----------------------------- */

//   const filteredUsers = users.filter((user) =>
//     JSON.stringify(user).toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   /* ----------------------------- MODAL ACTIONS ----------------------------- */

//   const addRole = () => {
//     const r = roleInput.trim();
//     if (r && !roles.includes(r)) setRoles([...roles, r]);
//     setRoleInput("");
//   };

//   const addDepartment = () => {
//     const d = departmentInput.trim();
//     if (d && !departments.includes(d)) setDepartments([...departments, d]);
//     setDepartmentInput("");
//   };

//   /* =======================================================================
//      JSX RENDER
//   ======================================================================= */

//   return (
//     <div style={{
//       padding: "20px",
//       fontFamily: "Arial, sans-serif",
//       backgroundColor: "#f5f5f5",
//       minHeight: "100vh"
//     }}>
//       {/* HEADER */}
//       <div style={{
//         marginBottom: "30px"
//       }}>
//         <h1 style={{
//           fontSize: "24px",
//           fontWeight: "bold",
//           marginBottom: "8px",
//           color: "#333"
//         }}>User Management System</h1>
//         <p style={{
//           fontSize: "14px",
//           color: "#666",
//           marginBottom: "20px"
//         }}>
//           Manage your team members, roles, and administrative settings.
//         </p>
//         <p style={{
//           fontSize: "12px",
//           color: "#999",
//           marginBottom: "20px"
//         }}>
//           Note: All user details can be edited except email (unique identifier)
//         </p>

//         <button onClick={addDummyUser} style={{
//           backgroundColor: "#007bff",
//           color: "white",
//           border: "none",
//           padding: "8px 16px",
//           borderRadius: "4px",
//           cursor: "pointer",
//           display: "flex",
//           alignItems: "center",
//           gap: "8px"
//         }}>
//           <FiUserPlus /> Add Dummy User
//         </button>

//         {error && <p style={{
//           color: "red",
//           marginTop: "10px"
//         }}>{error}</p>}
//       </div>

//       {/* LIST SECTION */}
//       <div style={{
//         backgroundColor: "white",
//         borderRadius: "8px",
//         boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
//         overflow: "hidden"
//       }}>
//         <div style={{
//           padding: "20px",
//           borderBottom: "1px solid #eee"
//         }}>
//           <h2 style={{
//             fontSize: "18px",
//             fontWeight: "bold",
//             marginBottom: "16px"
//           }}>Team Members ({filteredUsers.length})</h2>

//           <div style={{
//             position: "relative",
//             width: "300px"
//           }}>
//             <FiSearch style={{
//               position: "absolute",
//               left: "10px",
//               top: "50%",
//               transform: "translateY(-50%)",
//               color: "#999"
//             }} />
//             <input
//               type="text"
//               style={{
//                 width: "100%",
//                 padding: "8px 8px 8px 35px",
//                 border: "1px solid #ddd",
//                 borderRadius: "4px",
//                 fontSize: "14px"
//               }}
//               placeholder="Search users..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         {/* TABLE */}
//         <div style={{
//           overflowX: "auto"
//         }}>
//           <table style={{
//             width: "100%",
//             borderCollapse: "collapse"
//           }}>
//             <thead>
//               <tr style={{
//                 backgroundColor: "#f8f9fa",
//                 borderBottom: "1px solid #dee2e6"
//               }}>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Name</th>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Email</th>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Department</th>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Role</th>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Tickets Issued</th>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Tickets Resolved</th>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Active</th>
//                 <th style={{
//                   padding: "12px",
//                   textAlign: "left",
//                   fontSize: "14px",
//                   fontWeight: "bold",
//                   color: "#333"
//                 }}>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredUsers.map((u, index) => (
//                 <tr key={u.id} style={{
//                   backgroundColor: index % 2 === 0 ? "#fff" : "#f8f9fa",
//                   borderBottom: "1px solid #dee2e6"
//                 }}>
//                   {/* EDIT MODE */}
//                   {editingId === u.id ? (
//                     <>
//                       <td style={{ padding: "12px" }}>
//                         <input
//                           style={{
//                             padding: "6px",
//                             border: "1px solid #ddd",
//                             borderRadius: "4px",
//                             width: "100%"
//                           }}
//                           name="firstName"
//                           value={editForm.firstName}
//                           onChange={(e) =>
//                             setEditForm({ ...editForm, firstName: e.target.value })
//                           }
//                         />
//                       </td>

//                       <td style={{ padding: "12px" }}>
//                         <input style={{
//                           padding: "6px",
//                           border: "1px solid #ddd",
//                           borderRadius: "4px",
//                           width: "100%",
//                           backgroundColor: "#f5f5f5"
//                         }} value={u.email} disabled />
//                       </td>

//                       <td style={{ padding: "12px" }}>
//                         <select
//                           style={{
//                             padding: "6px",
//                             border: "1px solid #ddd",
//                             borderRadius: "4px",
//                             width: "100%"
//                           }}
//                           value={editForm.department}
//                           onChange={(e) =>
//                             setEditForm({ ...editForm, department: e.target.value })
//                           }
//                         >
//                           {departments.map((d) => (
//                             <option key={d}>{d}</option>
//                           ))}
//                         </select>
//                       </td>

//                       <td style={{ padding: "12px" }}>
//                         <select
//                           style={{
//                             padding: "6px",
//                             border: "1px solid #ddd",
//                             borderRadius: "4px",
//                             width: "100%"
//                           }}
//                           value={editForm.role}
//                           onChange={(e) =>
//                             setEditForm({ ...editForm, role: e.target.value })
//                           }
//                         >
//                           {roles.map((r) => (
//                             <option key={r}>{r}</option>
//                           ))}
//                         </select>
//                       </td>

//                       <td style={{ padding: "12px" }}>{u.ticketsIssued}</td>
//                       <td style={{ padding: "12px" }}>{u.ticketsResolved}</td>

//                       <td style={{ padding: "12px" }}>
//                         <input
//                           type="checkbox"
//                           checked={editForm.active}
//                           onChange={(e) =>
//                             setEditForm({ ...editForm, active: e.target.checked })
//                           }
//                         />
//                       </td>

//                       <td style={{ padding: "12px" }}>
//                         <button style={{
//                           backgroundColor: "#28a745",
//                           color: "white",
//                           border: "none",
//                           borderRadius: "4px",
//                           padding: "6px 10px",
//                           marginRight: "8px",
//                           cursor: "pointer"
//                         }} onClick={saveEdit}>
//                           <FiCheck />
//                         </button>
//                         <button style={{
//                           backgroundColor: "#dc3545",
//                           color: "white",
//                           border: "none",
//                           borderRadius: "4px",
//                           padding: "6px 10px",
//                           cursor: "pointer"
//                         }} onClick={cancelEdit}>
//                           <FiX />
//                         </button>
//                       </td>
//                     </>
//                   ) : (
//                     /* VIEW MODE */
//                     <>
//                       <td style={{ padding: "12px" }}>
//                         <div style={{
//                           display: "flex",
//                           alignItems: "center",
//                           gap: "8px"
//                         }}>
//                           <div style={{
//                             width: "32px",
//                             height: "32px",
//                             borderRadius: "50%",
//                             backgroundColor: "#007bff",
//                             color: "white",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             fontSize: "14px",
//                             fontWeight: "bold"
//                           }}>
//                             {u.firstName?.charAt(0) || "U"}
//                           </div>
//                           {u.firstName} {u.lastName}
//                         </div>
//                       </td>

//                       <td style={{ padding: "12px" }}>{u.email}</td>

//                       <td style={{ padding: "12px" }}>
//                         <span
//                           style={{
//                             backgroundColor: "#e9ecef",
//                             color: "#495057",
//                             padding: "4px 8px",
//                             borderRadius: "4px",
//                             fontSize: "12px"
//                           }}
//                         >
//                           {u.department}
//                         </span>
//                       </td>

//                       <td style={{ padding: "12px" }}>
//                         <span style={{
//                           backgroundColor: "#e9ecef",
//                           color: "#495057",
//                           padding: "4px 8px",
//                           borderRadius: "4px",
//                           fontSize: "12px"
//                         }}>
//                           {u.role}
//                         </span>
//                       </td>

//                       <td style={{ padding: "12px" }}>{u.ticketsIssued}</td>
//                       <td style={{ padding: "12px" }}>{u.ticketsResolved}</td>

//                       <td style={{ padding: "12px" }}>
//                         <span
//                           style={{
//                             display: "inline-block",
//                             width: "10px",
//                             height: "10px",
//                             borderRadius: "50%",
//                             backgroundColor: u.active ? "#28a745" : "#dc3545"
//                           }}
//                         ></span>
//                       </td>

//                       <td style={{ padding: "12px" }}>
//                         <button style={{
//                           backgroundColor: "#007bff",
//                           color: "white",
//                           border: "none",
//                           borderRadius: "4px",
//                           padding: "6px 10px",
//                           marginRight: "8px",
//                           cursor: "pointer"
//                         }} onClick={() => startEdit(u)}>
//                           <FiEdit2 />
//                         </button>
//                         <button
//                           style={{
//                             backgroundColor: "#dc3545",
//                             color: "white",
//                             border: "none",
//                             borderRadius: "4px",
//                             padding: "6px 10px",
//                             cursor: "pointer"
//                           }}
//                           onClick={() => removeUser(u.id)}
//                         >
//                           <FiTrash2 />
//                         </button>
//                       </td>
//                     </>
//                   )}
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {filteredUsers.length === 0 && (
//             <div style={{
//               padding: "40px",
//               textAlign: "center",
//               color: "#999"
//             }}>No users found</div>
//           )}
//         </div>
//       </div>

//       {/* Role Modal */}
//       {showRoleModal && (
//         <div style={{
//           position: "fixed",
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: "rgba(0,0,0,0.5)",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: "white",
//             borderRadius: "8px",
//             padding: "20px",
//             width: "400px",
//             maxWidth: "90vw"
//           }}>
//             <h3 style={{
//               marginBottom: "16px",
//               fontSize: "18px",
//               fontWeight: "bold"
//             }}>Edit Roles</h3>

//             <div style={{
//               display: "flex",
//               marginBottom: "16px"
//             }}>
//               <input
//                 type="text"
//                 style={{
//                   flex: 1,
//                   padding: "8px",
//                   border: "1px solid #ddd",
//                   borderRadius: "4px 0 0 4px"
//                 }}
//                 placeholder="Add new role"
//                 value={roleInput}
//                 onChange={(e) => setRoleInput(e.target.value)}
//               />
//               <button onClick={addRole} style={{
//                 backgroundColor: "#007bff",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "0 4px 4px 0",
//                 padding: "8px 16px",
//                 cursor: "pointer"
//               }}>
//                 Add
//               </button>
//             </div>

//             <div style={{
//               maxHeight: "200px",
//               overflowY: "auto",
//               marginBottom: "16px"
//             }}>
//               {roles.map((r) => (
//                 <div key={r} style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   padding: "8px",
//                   borderBottom: "1px solid #eee"
//                 }}>
//                   <span>{r}</span>
//                   <FiMinus
//                     style={{
//                       color: "#dc3545",
//                       cursor: "pointer"
//                     }}
//                     onClick={() => setRoleToDelete(r)}
//                   />
//                 </div>
//               ))}
//             </div>

//             <button style={{
//               backgroundColor: "#6c757d",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               padding: "8px 16px",
//               cursor: "pointer",
//               width: "100%"
//             }} onClick={() => setShowRoleModal(false)}>
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Department Modal */}
//       {showDepartmentModal && (
//         <div style={{
//           position: "fixed",
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: "rgba(0,0,0,0.5)",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: "white",
//             borderRadius: "8px",
//             padding: "20px",
//             width: "400px",
//             maxWidth: "90vw"
//           }}>
//             <h3 style={{
//               marginBottom: "16px",
//               fontSize: "18px",
//               fontWeight: "bold"
//             }}>Edit Departments</h3>

//             <div style={{
//               display: "flex",
//               marginBottom: "16px"
//             }}>
//               <input
//                 type="text"
//                 style={{
//                   flex: 1,
//                   padding: "8px",
//                   border: "1px solid #ddd",
//                   borderRadius: "4px 0 0 4px"
//                 }}
//                 placeholder="Add new department"
//                 value={departmentInput}
//                 onChange={(e) => setDepartmentInput(e.target.value)}
//               />
//               <button onClick={addDepartment} style={{
//                 backgroundColor: "#007bff",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "0 4px 4px 0",
//                 padding: "8px 16px",
//                 cursor: "pointer"
//               }}>
//                 Add
//               </button>
//             </div>

//             <div style={{
//               maxHeight: "200px",
//               overflowY: "auto",
//               marginBottom: "16px"
//             }}>
//               {departments.map((d) => (
//                 <div key={d} style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   padding: "8px",
//                   borderBottom: "1px solid #eee"
//                 }}>
//                   <span>{d}</span>
//                   <FiMinus
//                     style={{
//                       color: "#dc3545",
//                       cursor: "pointer"
//                     }}
//                     onClick={() => setDepartmentToDelete(d)}
//                   />
//                 </div>
//               ))}
//             </div>

//             <button
//               style={{
//                 backgroundColor: "#6c757d",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "4px",
//                 padding: "8px 16px",
//                 cursor: "pointer",
//                 width: "100%"
//               }}
//               onClick={() => setShowDepartmentModal(false)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }















// 

import React, { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  FiUserPlus, FiEdit2, FiTrash2, FiCheck, FiX, FiSearch, FiPlus, FiMinus,
} from "react-icons/fi";

const USERS_KEY = "user-management-users";
const ROLES_KEY = "user-management-roles";
const DEPARTMENTS_KEY = "user-management-departments";

const defaultRoles = [
  "Associate Developer",
  "Senior Developer",
  "HR",
  "Administration",
];

const defaultDepartments = [
  "Front End",
  "Back End",
  "Middle Ware",
  "AI/ML",
  "Flow Track",
  "DevOps",
  "Networking",
  "Testing",
  "HR",
  "Marketing",
];

function getStored(key, fallback) {
  const saved = localStorage.getItem(key);
  try {
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}
function setStored(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export default function Users() {
  const [users, setUsers] = useState(() => getStored(USERS_KEY, []));
  const [roles, setRoles] = useState(() => getStored(ROLES_KEY, defaultRoles));
  const [departments, setDepartments] = useState(() =>
    getStored(DEPARTMENTS_KEY, defaultDepartments)
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showDepartmentModal, setShowDepartmentModal] = useState(false);
  const [roleInput, setRoleInput] = useState("");
  const [departmentInput, setDepartmentInput] = useState("");
  const [roleToDelete, setRoleToDelete] = useState("");
  const [departmentToDelete, setDepartmentToDelete] = useState("");

  useEffect(() => setStored(USERS_KEY, users), [users]);
  useEffect(() => setStored(ROLES_KEY, roles), [roles]);
  useEffect(() => setStored(DEPARTMENTS_KEY, departments), [departments]);

  const startEdit = (u) => {
    setEditingId(u.id);
    setEditForm({ ...u });
    setError(null);
  };
  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };
  const saveEdit = () => {
    if (!editForm.firstName.trim() || !editForm.email.trim()) {
      setError("First Name and Email cannot be empty.");
      return;
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === editingId ? { ...editForm } : u))
    );
    cancelEdit();
  };
  const removeUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };
  const addDummyUser = () => {
    const newUser = {
      id: uuidv4(),
      firstName: "New",
      lastName: "User",
      email: `user${Math.floor(Math.random() * 10000)}@example.com`,
      department: departments[0],
      role: roles[0],
      ticketsIssued: 0,
      ticketsResolved: 0,
      active: true,
    };
    setUsers((prev) => [...prev, newUser]);
  };
  const filteredUsers = users.filter((user) =>
    JSON.stringify(user).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addRole = () => {
    const r = roleInput.trim();
    if (r && !roles.includes(r)) setRoles([...roles, r]);
    setRoleInput("");
  };
  const addDepartment = () => {
    const d = departmentInput.trim();
    if (d && !departments.includes(d)) setDepartments([...departments, d]);
    setDepartmentInput("");
  };

  return (
    <div style={{
      padding: "0",
      fontFamily: "Inter, Arial, sans-serif",
      backgroundColor: "#DBF2FD", // Main background color from screenshot
      minHeight: "100vh"
    }}>
      {/* HEADER */}
      <div style={{
        padding: "38px 0 0",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "32px",
          fontWeight: 700,
          marginBottom: "7px",
          color: "#25415F"
        }}>
          User Management System <span role="img" aria-label="man">🧑‍💼</span>
        </h1>
        <p style={{
          fontSize: "16px",
          color: "#25415F",
          marginBottom: "4px",
          fontWeight: 350
        }}>
          Manage your team members, roles, and administrative settings.
        </p>
        <p style={{
          fontSize: "13px",
          color: "#289C91",
          marginBottom: "25px"
        }}>
          Note: All user details can be edited except email (unique identifier).
        </p>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "center"
      }}>
        <div style={{
          background: "#fff",
          borderRadius: "13px",
          boxShadow: "0 2px 26px 0 rgba(79,114,205,.14)",
          width: "900px",
          maxWidth: "96vw",
          margin: "0 auto 32px",
          overflow: "hidden"
        }}>
          {/* Team Header & Search */}
          <div style={{
            borderBottom: "1px solid #EDF4FA",
            padding: "24px 26px 18px",
            backgroundColor: "#fff",
            borderTopLeftRadius: "13px",
            borderTopRightRadius: "13px"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <h2 style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#25415F"
              }}>
                Team Members ({filteredUsers.length})
              </h2>
              <div style={{
                position: "relative",
                width: "250px"
              }}>
                <FiSearch style={{
                  position: "absolute",
                  left: "11px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#A2B8C2"
                }} />
                <input
                  type="text"
                  style={{
                    width: "100%",
                    padding: "9px 11px 9px 35px",
                    border: "1px solid #B8E0F4",
                    backgroundColor: "#F3F9FC",
                    borderRadius: "7px",
                    fontSize: "15px",
                    color: "#25415F"
                  }}
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Add User Button */}
          <div style={{
            padding: "20px 26px 0",
            backgroundColor: "#fff",
            display: "flex",
            justifyContent: "flex-end"
          }}>
            <button onClick={addDummyUser} style={{
              backgroundColor: "#00C4A7",
              color: "white",
              border: "none",
              padding: "10px 22px",
              borderRadius: "7px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "15px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 2px 8px rgba(0,196,167,0.13)"
            }}>
              <FiUserPlus /> Add Dummy User
            </button>
          </div>
          {error && <p style={{
            color: "#dc3545",
            marginTop: "10px",
            textAlign: "center"
          }}>{error}</p>}

          {/* Users Table */}
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "10px",
            }}>
              <thead>
                <tr style={{
                  backgroundColor: "#F3F9FC",
                  borderBottom: "1px solid #EDF4FA"
                }}>
                  {["Name", "Email", "Department", "Role", "Tickets Issued", "Tickets Resolved", "Active", "Actions"].map((th, idx) => (
                    <th key={th} style={{
                      padding: "13px 10px",
                      textAlign: "left",
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#25415F"
                    }}>
                      {th}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u, index) => (
                  <tr key={u.id} style={{
                    backgroundColor: index % 2 === 0 ? "#F6FBFF" : "#fff",
                    borderBottom: "1.5px solid #EDF4FA",
                    transition: "all .15s"
                  }}>
                    {editingId === u.id ? (
                      <>
                        <td style={{ padding: "13px 10px" }}>
                          <input
                            style={{
                              padding: "7px",
                              border: "1px solid #B8E0F4",
                              borderRadius: "7px",
                              width: "100%",
                              background: "#F3F9FC"
                            }}
                            name="firstName"
                            value={editForm.firstName}
                            onChange={(e) =>
                              setEditForm({ ...editForm, firstName: e.target.value })
                            }
                          />
                        </td>
                        <td style={{ padding: "13px 10px" }}>
                          <input style={{
                            padding: "7px",
                            border: "1px solid #B8E0F4",
                            borderRadius: "7px",
                            width: "100%",
                            backgroundColor: "#EDF4FA",
                            color: "#a2b8c2"
                          }} value={u.email} disabled />
                        </td>
                        <td style={{ padding: "13px 10px" }}>
                          <select style={{
                            padding: "7px",
                            border: "1px solid #B8E0F4",
                            borderRadius: "7px",
                            width: "100%",
                            background: "#F3F9FC",
                          }}
                            value={editForm.department}
                            onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                          >
                            {departments.map((d) => (
                              <option key={d}>{d}</option>
                            ))}
                          </select>
                        </td>
                        <td style={{ padding: "13px 10px" }}>
                          <select style={{
                            padding: "7px",
                            border: "1px solid #B8E0F4",
                            borderRadius: "7px",
                            width: "100%",
                            background: "#F3F9FC",
                          }}
                            value={editForm.role}
                            onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                          >
                            {roles.map((r) => (
                              <option key={r}>{r}</option>
                            ))}
                          </select>
                        </td>
                        <td style={{ padding: "13px 10px" }}>{u.ticketsIssued}</td>
                        <td style={{ padding: "13px 10px" }}>{u.ticketsResolved}</td>
                        <td style={{ padding: "13px 10px" }}>
                          <input
                            type="checkbox"
                            checked={editForm.active}
                            onChange={(e) =>
                              setEditForm({ ...editForm, active: e.target.checked })
                            }
                          />
                        </td>
                        <td style={{ padding: "13px 10px" }}>
                          <button style={{
                            backgroundColor: "#00C4A7",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "6px 12px",
                            marginRight: "8px",
                            cursor: "pointer"
                          }} onClick={saveEdit}>
                            <FiCheck />
                          </button>
                          <button style={{
                            backgroundColor: "#EC5B67",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "6px 12px",
                            cursor: "pointer"
                          }} onClick={cancelEdit}>
                            <FiX />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td style={{ padding: "13px 10px" }}>
                          <div style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "11px"
                          }}>
                            <div style={{
                              width: "33px",
                              height: "33px",
                              borderRadius: "50%",
                              backgroundColor: "#78ACEB",
                              color: "white",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "15px",
                              fontWeight: "bold"
                            }}>
                              {u.firstName?.charAt(0) || "U"}
                            </div>
                            <span style={{ color: "#25415F" }}>
                              {u.firstName} {u.lastName}
                            </span>
                          </div>
                        </td>
                        <td style={{ padding: "13px 10px", color: "#25415F" }}>{u.email}</td>
                        <td style={{ padding: "13px 10px" }}>
                          <span style={{
                            backgroundColor: "#CEF4FF",
                            color: "#25415F",
                            padding: "5px 13px",
                            borderRadius: "6px",
                            fontSize: "13px",
                            fontWeight: 500,
                            display: "inline-block"
                          }}>
                            {u.department}
                          </span>
                        </td>
                        <td style={{ padding: "13px 10px" }}>
                          <span style={{
                            backgroundColor: "#CEF4FF",
                            color: "#289C91",
                            padding: "5px 13px",
                            borderRadius: "6px",
                            fontSize: "13px",
                            fontWeight: "bold",
                            display: "inline-block"
                          }}>
                            {u.role}
                          </span>
                        </td>
                        <td style={{ padding: "13px 10px", color: "#25415F" }}>{u.ticketsIssued}</td>
                        <td style={{ padding: "13px 10px", color: "#25415F" }}>{u.ticketsResolved}</td>
                        <td style={{ padding: "13px 10px" }}>
                          <span style={{
                            display: "inline-block",
                            width: "14px",
                            height: "14px",
                            borderRadius: "50%",
                            backgroundColor: u.active ? "#00C4A7" : "#EC5B67",
                            border: "2px solid #fff",
                            boxShadow: "0 2px 6px rgb(0 0 0 / 3%)"
                          }}>
                          </span>
                        </td>
                        <td style={{ padding: "13px 10px" }}>
                          <button style={{
                            backgroundColor: "#78ACEB",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "7px 13px",
                            marginRight: "8px",
                            cursor: "pointer"
                          }} onClick={() => startEdit(u)}>
                            <FiEdit2 />
                          </button>
                          <button style={{
                            backgroundColor: "#EC5B67",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "7px 13px",
                            cursor: "pointer"
                          }} onClick={() => removeUser(u.id)}>
                            <FiTrash2 />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredUsers.length === 0 && (
              <div style={{
                padding: "40px",
                textAlign: "center",
                color: "#A2B8C2"
              }}>No users found</div>
            )}
          </div>
        </div>
      </div>

      {/* Role Modal */}
      {showRoleModal && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,194,165,.09)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "13px",
            padding: "28px",
            width: "340px",
            maxWidth: "95vw"
          }}>
            <h3 style={{
              marginBottom: "17px",
              fontSize: "20px",
              fontWeight: "700",
              color: "#25415F"
            }}>Edit Roles</h3>
            <div style={{
              display: "flex",
              marginBottom: "17px"
            }}>
              <input
                type="text"
                style={{
                  flex: 1,
                  padding: "8px",
                  border: "1px solid #B8E0F4",
                  borderRadius: "7px 0 0 7px",
                  backgroundColor: "#F3F9FC",
                  fontSize: "14px"
                }}
                placeholder="Add new role"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
              />
              <button onClick={addRole} style={{
                backgroundColor: "#00C4A7",
                color: "white",
                border: "none",
                borderRadius: "0 7px 7px 0",
                padding: "8px 13px",
                cursor: "pointer",
                fontWeight: "bold"
              }}>
                Add
              </button>
            </div>
            <div style={{
              maxHeight: "200px",
              overflowY: "auto",
              marginBottom: "17px"
            }}>
              {roles.map((r) => (
                <div key={r} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1.2px solid #EDF4FA"
                }}>
                  <span>{r}</span>
                  <FiMinus
                    style={{
                      color: "#EC5B67",
                      cursor: "pointer"
                    }}
                    onClick={() => setRoleToDelete(r)}
                  />
                </div>
              ))}
            </div>
            <button style={{
              backgroundColor: "#A2B8C2",
              color: "white",
              border: "none",
              borderRadius: "7px",
              padding: "9px 13px",
              cursor: "pointer",
              fontWeight: "bold",
              width: "100%"
            }} onClick={() => setShowRoleModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Department Modal */}
      {showDepartmentModal && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,194,165,.09)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "13px",
            padding: "28px",
            width: "340px",
            maxWidth: "95vw"
          }}>
            <h3 style={{
              marginBottom: "17px",
              fontSize: "20px",
              fontWeight: "700",
              color: "#25415F"
            }}>Edit Departments</h3>
            <div style={{
              display: "flex",
              marginBottom: "17px"
            }}>
              <input
                type="text"
                style={{
                  flex: 1,
                  padding: "8px",
                  border: "1px solid #B8E0F4",
                  borderRadius: "7px 0 0 7px",
                  backgroundColor: "#F3F9FC",
                  fontSize: "14px"
                }}
                placeholder="Add new department"
                value={departmentInput}
                onChange={(e) => setDepartmentInput(e.target.value)}
              />
              <button onClick={addDepartment} style={{
                backgroundColor: "#00C4A7",
                color: "white",
                border: "none",
                borderRadius: "0 7px 7px 0",
                padding: "8px 13px",
                cursor: "pointer",
                fontWeight: "bold"
              }}>
                Add
              </button>
            </div>
            <div style={{
              maxHeight: "200px",
              overflowY: "auto",
              marginBottom: "17px"
            }}>
              {departments.map((d) => (
                <div key={d} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1.2px solid #EDF4FA"
                }}>
                  <span>{d}</span>
                  <FiMinus
                    style={{
                      color: "#EC5B67",
                      cursor: "pointer"
                    }}
                    onClick={() => setDepartmentToDelete(d)}
                  />
                </div>
              ))}
            </div>
            <button style={{
              backgroundColor: "#A2B8C2",
              color: "white",
              border: "none",
              borderRadius: "7px",
              padding: "9px 13px",
              cursor: "pointer",
              fontWeight: "bold",
              width: "100%"
            }} onClick={() => setShowDepartmentModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
