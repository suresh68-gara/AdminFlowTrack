
// // import React, { useEffect, useState } from 'react';
// // import { getCurrentUser, listIssues } from '../../services/mockApi';

// // export default function ForYou() {
// //   const [user, setUser] = useState(getCurrentUser());
// //   const [issues, setIssues] = useState([]);

// //   useEffect(()=>{ listIssues().then(setIssues); },[]);

// //   const mine = issues.filter(i=>i.assignee===user?.id);

// //   return (
// //     <div className="grid">
// //       <div className="card">
// //         <h2>For You</h2>
// //         <p className="small">Welcome back, {user?.name}</p>
// //         <h3>Your assigned issues</h3>
// //         <ul>{mine.map(i=>(<li key={i.id}>{i.title} — {i.status}</li>))}</ul>
// //       </div>
// //       <div className="card">
// //         <h3>Quick actions</h3>
// //         <div style={{display:'flex',flexDirection:'column',gap:8}}>
// //           <a className="btn" href="/issues/new">Create issue</a>
// //           <a className="btn" href="/projects">Create project</a>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }




// import React, { useEffect, useState } from 'react';
// import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';

// export default function ForYou() {
//   const [user, setUser] = useState(getCurrentUser());
//   const [issues, setIssues] = useState([]);
//   const [notifications, setNotifications] = useState([]);
//   const [showTodayOnly, setShowTodayOnly] = useState(false);

//   useEffect(() => {
//     listIssues().then(setIssues);
//     listNotifs().then(setNotifications);
//   }, []);

//   const mine = issues.filter(i => i.assignee === user?.id);

//   const today = new Date().toISOString().slice(0, 10);
//   const thisWeek = new Date();
//   thisWeek.setDate(thisWeek.getDate() + 7);
//   const weekEnd = thisWeek.toISOString().slice(0, 10);

//   const filteredIssues = mine.filter(i => {
//     if (!i.dueDate) return false;
//     if (showTodayOnly) return i.dueDate === today;
//     return i.dueDate >= today && i.dueDate <= weekEnd;
//   });

//   const containerStyle = {
//     padding: '2rem',
//     fontFamily: 'Segoe UI, sans-serif',
//     backgroundColor: '#f4f6f8',
//   };

//   const headerStyle = {
//     marginBottom: '2rem',
//   };

//   const gridStyle = {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//     gap: '1.5rem',
//   };

//   const cardStyle = {
//     background: '#fff',
//     borderRadius: '8px',
//     padding: '1.5rem',
//     boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
//     transition: 'box-shadow 0.3s ease',
//   };

//   const cardHoverStyle = {
//     ...cardStyle,
//     boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
//   };

//   const btnStyle = {
//     backgroundColor: '#1976d2',
//     color: 'white',
//     padding: '0.6rem 1rem',
//     borderRadius: '6px',
//     textDecoration: 'none',
//     textAlign: 'center',
//     marginBottom: '0.5rem',
//     display: 'inline-block',
//   };

//   const statusStyle = status => ({
//     fontSize: '0.85rem',
//     padding: '0.2rem 0.5rem',
//     borderRadius: '4px',
//     marginRight: '0.5rem',
//     backgroundColor: status === 'Open' ? '#e0f7fa' : '#fbe9e7',
//     color: status === 'Open' ? '#00796b' : '#d84315',
//   });

//   return (
//     <div style={containerStyle}>
//       <div style={headerStyle}>
//         <h1>👋 Welcome, {user?.name}</h1>
//         <p>Here’s what’s happening this week</p>
//       </div>

//       <div style={gridStyle}>
//         {/* Assigned Tasks */}
//         <div style={cardStyle}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <h2>🗂️ Your Boards</h2>
//             <label style={{ fontSize: '0.9rem' }}>
//               <input
//                 type="checkbox"
//                 checked={showTodayOnly}
//                 onChange={() => setShowTodayOnly(!showTodayOnly)}
//                 style={{ marginRight: '0.5rem' }}
//               />
//               Show only today's tasks
//             </label>
//           </div>
//           <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
//             {filteredIssues.length > 0 ? (
//               filteredIssues.map(i => (
//                 <li key={i.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
//                   <strong>{i.title}</strong><br />
//                   <span style={statusStyle(i.status)}>{i.status}</span>
//                   <span style={{ fontSize: '0.8rem', color: '#666' }}>Due: {i.dueDate}</span>
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic' }}>No tasks found</li>
//             )}
//           </ul>
//         </div>

//         {/* Notifications */}
//         <div style={cardStyle}>
//           <h2>🔔 Notifications & Mentions</h2>
//           <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
//             {notifications.length > 0 ? (
//               notifications.map(n => (
//                 <li key={n.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
//                   {n.message}
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic' }}>No new notifications</li>
//             )}
//           </ul>
//         </div>

//         {/* Recently Viewed */}
//         <div style={cardStyle}>
//           <h2>🕵️ Recently Viewed</h2>
//           <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Feature coming soon</p>
//         </div>

//         {/* Quick Actions */}
//         <div style={cardStyle}>
//           <h2>⚡ Quick Actions</h2>
//           <div style={{ display: 'flex', flexDirection: 'column', marginTop: '1rem' }}>
//             <a style={btnStyle} href="/issues/new">➕ Create Issue</a>
//             <a style={btnStyle} href="/projects">📁 Create Project</a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from 'react';
// import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';
// import { useNavigate } from 'react-router-dom';

// export default function ForYou() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(getCurrentUser());
//   const [issues, setIssues] = useState([]);
//   const [notifications, setNotifications] = useState([]);
//   const [showTodayOnly, setShowTodayOnly] = useState(false);

//   useEffect(() => {
//     listIssues().then(setIssues);
//     listNotifs().then(setNotifications);
//   }, []);

//   const mine = issues.filter(i => i.assignee === user?.id);

//   const today = new Date().toISOString().slice(0, 10);
//   const thisWeek = new Date();
//   thisWeek.setDate(thisWeek.getDate() + 7);
//   const weekEnd = thisWeek.toISOString().slice(0, 10);

//   const filteredIssues = mine.filter(i => {
//     if (!i.dueDate) return false;
//     if (showTodayOnly) return i.dueDate === today;
//     return i.dueDate >= today && i.dueDate <= weekEnd;
//   });

//   const containerStyle = { padding: '2rem', fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f4f6f8' };
//   const headerStyle = { marginBottom: '2rem' };
//   const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' };
//   const cardStyle = { background: '#fff', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' };
//   const btnStyle = { backgroundColor: '#1976d2', color: 'white', padding: '0.6rem 1rem', borderRadius: '6px', textAlign: 'center', marginBottom: '0.5rem', cursor: 'pointer', border: 'none' };
//   const statusStyle = status => ({
//     fontSize: '0.85rem',
//     padding: '0.2rem 0.5rem',
//     borderRadius: '4px',
//     marginRight: '0.5rem',
//     backgroundColor: status === 'Open' ? '#e0f7fa' : '#fbe9e7',
//     color: status === 'Open' ? '#00796b' : '#d84315',
//   });

//   return (
//     <div style={containerStyle}>
//       <div style={headerStyle}>
//         <h1>👋 Welcome, {user?.name}</h1>
//         <p>Here’s what’s happening this week</p>
//       </div>

//       <div style={gridStyle}>
//         {/* Assigned Tasks */}
//         <div style={cardStyle}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <h2>🗂️ Your Boards</h2>
//             <label style={{ fontSize: '0.9rem' }}>
//               <input
//                 type="checkbox"
//                 checked={showTodayOnly}
//                 onChange={() => setShowTodayOnly(!showTodayOnly)}
//                 style={{ marginRight: '0.5rem' }}
//               />
//               Show only today's tasks
//             </label>
//           </div>
//           <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
//             {filteredIssues.length > 0 ? (
//               filteredIssues.map(i => (
//                 <li key={i.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
//                   <strong>{i.title}</strong><br />
//                   <span style={statusStyle(i.status)}>{i.status}</span>
//                   <span style={{ fontSize: '0.8rem', color: '#666' }}> Due: {i.dueDate}</span>
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic' }}>No tasks found</li>
//             )}
//           </ul>
//         </div>

//         {/* Notifications */}
//         <div style={cardStyle}>
//           <h2>🔔 Notifications & Mentions</h2>
//           <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
//             {notifications.length > 0 ? (
//               notifications.map(n => (
//                 <li key={n.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
//                   {n.message}
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic' }}>No new notifications</li>
//             )}
//           </ul>
//         </div>

//         {/* Recently Viewed */}
//         <div style={cardStyle}>
//           <h2>🕵️ Recently Viewed</h2>
//           <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Feature coming soon</p>
//         </div>

//         {/* Quick Actions */}
//         <div style={cardStyle}>
//           <h2>⚡ Quick Actions</h2>
//           <div style={{ display: 'flex', flexDirection: 'column', marginTop: '1rem' }}>
//             <button style={btnStyle} onClick={() => navigate('/issues/new')}>
//               ➕ Create Issue
//             </button>
//             <button style={{ ...btnStyle, backgroundColor: '#10b981' }} onClick={() => navigate('/projects/new')}>
//               📁 Create Project
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }







// import React, { useEffect, useState } from 'react';
// import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';
// import { useNavigate } from 'react-router-dom';

// export default function ForYou() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(getCurrentUser());
//   const [issues, setIssues] = useState([]);
//   const [notifications, setNotifications] = useState([]);
//   const [showTodayOnly, setShowTodayOnly] = useState(false);

//   useEffect(() => {
//     listIssues().then(setIssues);
//     listNotifs().then(setNotifications);
//   }, []);

//   const mine = issues.filter(i => i.assignee === user?.id);

//   const today = new Date().toISOString().slice(0, 10);
//   const thisWeek = new Date();
//   thisWeek.setDate(thisWeek.getDate() + 7);
//   const weekEnd = thisWeek.toISOString().slice(0, 10);

//   const filteredIssues = mine.filter(i => {
//     if (!i.dueDate) return false;
//     if (showTodayOnly) return i.dueDate === today;
//     return i.dueDate >= today && i.dueDate <= weekEnd;
//   });

//   const containerStyle = { padding: '2rem', fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f4f6f8' };
//   const headerStyle = { marginBottom: '2rem' };
//   const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' };
//   const cardStyle = { background: '#fff', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' };
//   const btnStyle = { backgroundColor: '#1976d2', color: 'white', padding: '0.6rem 1rem', borderRadius: '6px', textAlign: 'center', marginBottom: '0.5rem', cursor: 'pointer', border: 'none' };
//   const statusStyle = status => ({
//     fontSize: '0.85rem',
//     padding: '0.2rem 0.5rem',
//     borderRadius: '4px',
//     marginRight: '0.5rem',
//     backgroundColor: status === 'Open' ? '#e0f7fa' : '#fbe9e7',
//     color: status === 'Open' ? '#00796b' : '#d84315',
//   });

//   return (
//     <div style={containerStyle}>
//       <div style={headerStyle}>
//         <h1>👋 Welcome, {user?.name}</h1>
//         <p>Here’s what’s happening this week</p>
//       </div>

//       <div style={gridStyle}>
//         {/* Assigned Tasks */}
//         <div style={cardStyle}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <h2>🗂️ Your Boards</h2>
//             <label style={{ fontSize: '0.9rem' }}>
//               <input
//                 type="checkbox"
//                 checked={showTodayOnly}
//                 onChange={() => setShowTodayOnly(!showTodayOnly)}
//                 style={{ marginRight: '0.5rem' }}
//               />
//               Show only today's tasks
//             </label>
//           </div>
//           <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
//             {filteredIssues.length > 0 ? (
//               filteredIssues.map(i => (
//                 <li key={i.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
//                   <strong>{i.title}</strong><br />
//                   <span style={statusStyle(i.status)}>{i.status}</span>
//                   <span style={{ fontSize: '0.8rem', color: '#666' }}> Due: {i.dueDate}</span>
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic' }}>No tasks found</li>
//             )}
//           </ul>
//         </div>
// {/* 
//         Notifications */}
//         {/* <div style={cardStyle}>
//           <h2>🔔 Notifications & Mentions</h2>
//           <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
//             {notifications.length > 0 ? (
//               notifications.map(n => (
//                 <li key={n.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
//                   {n.message}
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic' }}>No new notifications</li>
//             )}
//           </ul>
//         </div> */}

//         {/* Recently Viewed */}
//         <div style={cardStyle}>
//           <h2>🕵️ Recently Viewed</h2>
//           <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Feature coming soon</p>
//         </div>

//         {/* Quick Actions */}
//         <div style={cardStyle}>
//           <h2>⚡ Quick Actions</h2>
//           <div style={{ display: 'flex', flexDirection: 'column', marginTop: '1rem' }}>
//             <button style={btnStyle} onClick={() => navigate('/issues/new')}>
//               ➕ Create Issue
//             </button>
//             <button style={{ ...btnStyle, backgroundColor: '#10b981' }} onClick={() => navigate('/projects')}>
//               📁 Create Project
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// today working

// import React, { useEffect, useState } from 'react';
// import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';
// import { useNavigate } from 'react-router-dom';

// export default function ForYou() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(getCurrentUser());
//   const [issues, setIssues] = useState([]); // always an array
//   const [notifications, setNotifications] = useState([]);
//   const [showTodayOnly, setShowTodayOnly] = useState(false);

//   useEffect(() => {
//     listIssues().then((res) => {
//       // Ensure issues is always an array
//       if (Array.isArray(res)) {
//         setIssues(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setIssues(res.data);
//       } else {
//         setIssues([]); // fallback
//       }
//     });

//     listNotifs().then((res) => {
//       if (Array.isArray(res)) {
//         setNotifications(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setNotifications(res.data);
//       } else {
//         setNotifications([]);
//       }
//     });
//   }, []);

//   // Only filter if issues is an array
//   const mine = Array.isArray(issues)
//     ? issues.filter((i) => i.assignee === user?.id)
//     : [];

//   const today = new Date().toISOString().slice(0, 10);
//   const thisWeek = new Date();
//   thisWeek.setDate(thisWeek.getDate() + 7);
//   const weekEnd = thisWeek.toISOString().slice(0, 10);

//   const filteredIssues = mine.filter((i) => {
//     if (!i.dueDate) return false;
//     if (showTodayOnly) return i.dueDate === today;
//     return i.dueDate >= today && i.dueDate <= weekEnd;
//   });

//   const containerStyle = { padding: '2rem', fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f4f6f8' };
//   const headerStyle = { marginBottom: '2rem' };
//   const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' };
//   const cardStyle = { background: '#fff', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' };
//   const btnStyle = { backgroundColor: '#1976d2', color: 'white', padding: '0.6rem 1rem', borderRadius: '6px', textAlign: 'center', marginBottom: '0.5rem', cursor: 'pointer', border: 'none' };
//   const statusStyle = (status) => ({
//     fontSize: '0.85rem',
//     padding: '0.2rem 0.5rem',
//     borderRadius: '4px',
//     marginRight: '0.5rem',
//     backgroundColor: status === 'Open' ? '#e0f7fa' : '#fbe9e7',
//     color: status === 'Open' ? '#00796b' : '#d84315',
//   });

//   return (
//     <div style={containerStyle}>
//       <div style={headerStyle}>
//         <h1>👋 Welcome, {user?.name}</h1>
//         <p>Here’s what’s happening this week</p>
//       </div>

//       <div style={gridStyle}>
//         {/* Assigned Tasks */}
//         <div style={cardStyle}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <h2>🗂️ Your Boards</h2>
//             <label style={{ fontSize: '0.9rem' }}>
//               <input
//                 type="checkbox"
//                 checked={showTodayOnly}
//                 onChange={() => setShowTodayOnly(!showTodayOnly)}
//                 style={{ marginRight: '0.5rem' }}
//               />
//               Show only today's tasks
//             </label>
//           </div>
//           <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
//             {filteredIssues.length > 0 ? (
//               filteredIssues.map((i) => (
//                 <li key={i.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
//                   <strong>{i.title}</strong>
//                   <br />
//                   <span style={statusStyle(i.status)}>{i.status}</span>
//                   <span style={{ fontSize: '0.8rem', color: '#666' }}> Due: {i.dueDate}</span>
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic' }}>No tasks found</li>
//             )}
//           </ul>
//         </div>

//         {/* Recently Viewed */}
//         <div style={cardStyle}>
//           <h2>🕵️ Recently Viewed</h2>
//           <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Feature coming soon</p>
//         </div>

//         {/* Quick Actions */}
//         <div style={cardStyle}>
//           <h2>⚡ Quick Actions</h2>
//           <div style={{ display: 'flex', flexDirection: 'column', marginTop: '1rem' }}>
//             {/* <button style={btnStyle} onClick={() => navigate('/issues/new')}> */}
//               {/* ➕ Create Issue */}
//             {/* </button> */}
//             <button style={{ ...btnStyle, backgroundColor: '#10b981' }} onClick={() => navigate('/projects')}>
//               📁 Create Project
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }






///////////////////////////////////////////////////////////

// import React, { useEffect, useState } from 'react';
// import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';
// import { useNavigate } from 'react-router-dom';

// export default function ForYou() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(getCurrentUser());
//   const [issues, setIssues] = useState([]);
//   const [notifications, setNotifications] = useState([]);
//   const [showTodayOnly, setShowTodayOnly] = useState(false);

//   useEffect(() => {
//     listIssues().then((res) => {
//       if (Array.isArray(res)) {
//         setIssues(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setIssues(res.data);
//       } else {
//         setIssues([]);
//       }
//     });

//     listNotifs().then((res) => {
//       if (Array.isArray(res)) {
//         setNotifications(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setNotifications(res.data);
//       } else {
//         setNotifications([]);
//       }
//     });
//   }, []);

//   const mine = Array.isArray(issues)
//     ? issues.filter((i) => i.assignee === user?.id)
//     : [];

//   const today = new Date().toISOString().slice(0, 10);
//   const thisWeek = new Date();
//   thisWeek.setDate(thisWeek.getDate() + 7);
//   const weekEnd = thisWeek.toISOString().slice(0, 10);

//   const filteredIssues = mine.filter((i) => {
//     if (!i.dueDate) return false;
//     if (showTodayOnly) return i.dueDate === today;
//     return i.dueDate >= today && i.dueDate <= weekEnd;
//   });

//   // Updated styles to match the screenshot
//   const containerStyle = { 
//     padding: '2rem', 
//     fontFamily: 'Segoe UI, sans-serif', 
//     backgroundColor: '#f5f7fa',
//     minHeight: '100vh'
//   };
  
//   const headerStyle = { 
//     marginBottom: '2rem' 
//   };
  
//   const titleStyle = {
//     fontSize: '1.8rem',
//     fontWeight: '600',
//     color: '#1a1a1a',
//     marginBottom: '0.5rem'
//   };
  
//   const subtitleStyle = {
//     fontSize: '1rem',
//     color: '#666',
//     margin: 0
//   };
  
//   const gridStyle = { 
//     display: 'grid', 
//     gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
//     gap: '1.5rem' 
//   };
  
//   const cardStyle = { 
//     background: '#fff', 
//     borderRadius: '12px', 
//     padding: '1.5rem', 
//     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//     border: '1px solid #eaeaea'
//   };
  
//   const cardTitleStyle = {
//     fontSize: '1.2rem',
//     fontWeight: '600',
//     color: '#1a1a1a',
//     marginBottom: '1rem',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '0.5rem'
//   };
  
//   const btnStyle = { 
//     backgroundColor: '#3b82f6', 
//     color: 'white', 
//     padding: '0.75rem 1rem', 
//     borderRadius: '8px', 
//     textAlign: 'center',
//     marginBottom: '0.75rem', 
//     cursor: 'pointer', 
//     border: 'none',
//     fontSize: '0.95rem',
//     fontWeight: '500',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '0.5rem',
//     width: '100%',
//     transition: 'background-color 0.2s'
//   };
  
//   const btnHoverStyle = {
//     backgroundColor: '#2563eb'
//   };
  
//   const statusStyle = (status) => ({
//     fontSize: '0.8rem',
//     padding: '0.3rem 0.6rem',
//     borderRadius: '6px',
//     marginRight: '0.5rem',
//     fontWeight: '500',
//     backgroundColor: status === 'Open' ? '#dbeafe' : '#fef3c7',
//     color: status === 'Open' ? '#1e40af' : '#92400e',
//   });
  
//   const checkboxStyle = {
//     marginRight: '0.5rem',
//     accentColor: '#3b82f6'
//   };
  
//   const checkboxLabelStyle = {
//     fontSize: '0.9rem',
//     color: '#555',
//     display: 'flex',
//     alignItems: 'center'
//   };

//   return (
//     <div style={containerStyle}>
//       <div style={headerStyle}>
//         <h1 style={titleStyle}>Welcome, {user?.name}</h1>
//         <p style={subtitleStyle}>Here's what's happening this week</p>
//       </div>

//       <div style={gridStyle}>
//         {/* Your Boards Section */}
//         <div style={cardStyle}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
//             <h2 style={cardTitleStyle}>
//               <span style={{ fontSize: '1.4rem' }}>🗂️</span> Your Boards
//             </h2>
//             <label style={checkboxLabelStyle}>
//               <input
//                 type="checkbox"
//                 checked={showTodayOnly}
//                 onChange={() => setShowTodayOnly(!showTodayOnly)}
//                 style={checkboxStyle}
//               />
//               Show only today's
//             </label>
//           </div>
//           <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
//             {filteredIssues.length > 0 ? (
//               filteredIssues.map((i) => (
//                 <li key={i.id} style={{ 
//                   padding: '0.75rem 0', 
//                   borderBottom: '1px solid #f0f0f0',
//                   display: 'flex',
//                   flexDirection: 'column'
//                 }}>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                     <strong style={{ fontSize: '0.95rem', color: '#1a1a1a' }}>{i.title}</strong>
//                     <span style={statusStyle(i.status)}>{i.status}</span>
//                   </div>
//                   <span style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.3rem' }}>Due: {i.dueDate}</span>
//                 </li>
//               ))
//             ) : (
//               <li style={{ color: '#999', fontStyle: 'italic', padding: '1rem 0', textAlign: 'center' }}>No tasks found</li>
//             )}
//           </ul>
//         </div>

//         {/* Recently Viewed Section */}
//         <div style={cardStyle}>
//           <h2 style={cardTitleStyle}>
//             <span style={{ fontSize: '1.4rem' }}>🕵️</span> Recently Viewed
//           </h2>
//           <p style={{ color: '#aaa', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' }}>Feature coming soon</p>
//         </div>

//         {/* Quick Actions Section */}
//         <div style={cardStyle}>
//           <h2 style={cardTitleStyle}>
//             <span style={{ fontSize: '1.4rem' }}>⚡</span> Quick Actions
//           </h2>
//           <div style={{ display: 'flex', flexDirection: 'column', marginTop: '0.5rem' }}>
//             <button 
//               style={btnStyle} 
//               onMouseOver={(e) => e.target.style.backgroundColor = btnHoverStyle.backgroundColor}
//               onMouseOut={(e) => e.target.style.backgroundColor = btnStyle.backgroundColor}
//               onClick={() => navigate('/projects')}
//             >
//               <span style={{ fontSize: '1.1rem' }}>📁</span> Create Project
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useEffect, useState } from 'react';
// import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';
// import { useNavigate } from 'react-router-dom';

// export default function ForYou() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(getCurrentUser());
//   const [issues, setIssues] = useState([]);
//   const [notifications, setNotifications] = useState([]);
//   const [showTodayOnly, setShowTodayOnly] = useState(false);

//   useEffect(() => {
//     listIssues().then((res) => {
//       if (Array.isArray(res)) {
//         setIssues(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setIssues(res.data);
//       } else {
//         setIssues([]);
//       }
//     });

//     listNotifs().then((res) => {
//       if (Array.isArray(res)) {
//         setNotifications(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setNotifications(res.data);
//       } else {
//         setNotifications([]);
//       }
//     });
//   }, []);

//   const mine = Array.isArray(issues)
//     ? issues.filter((i) => i.assignee === user?.id)
//     : [];

//   const today = new Date().toISOString().slice(0, 10);
//   const thisWeek = new Date();
//   thisWeek.setDate(thisWeek.getDate() + 7);
//   const weekEnd = thisWeek.toISOString().slice(0, 10);

//   const filteredIssues = mine.filter((i) => {
//     if (!i.dueDate) return false;
//     if (showTodayOnly) return i.dueDate === today;
//     return i.dueDate >= today && i.dueDate <= weekEnd;
//   });

//   // Updated styles with background image
//   const containerStyle = { 
//     padding: '2rem', 
//     fontFamily: 'Segoe UI, sans-serif', 
//     backgroundImage: 'url("https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&q=80")',
//     backgroundSize: 'cover',
//     backgroundPosition: 'center',
//     backgroundAttachment: 'fixed',
//     minHeight: '100vh',
//     position: 'relative'
//   };

//   // Optional: Add an overlay for better text readability
//   const overlayStyle = {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(255, 255, 255, 0.85)',
//     zIndex: 0
//   };

//   const contentWrapperStyle = {
//     position: 'relative',
//     zIndex: 1
//   };
  
//   const headerStyle = { 
//     marginBottom: '2rem' 
//   };
  
//   const titleStyle = {
//     fontSize: '1.8rem',
//     fontWeight: '600',
//     color: '#1a1a1a',
//     marginBottom: '0.5rem'
//   };
  
//   const subtitleStyle = {
//     fontSize: '1rem',
//     color: '#666',
//     margin: 0
//   };
  
//   const gridStyle = { 
//     display: 'grid', 
//     gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
//     gap: '1.5rem' 
//   };
  
//   const cardStyle = { 
//     background: 'rgba(255, 255, 255, 0.95)', 
//     borderRadius: '12px', 
//     padding: '1.5rem', 
//     boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
//     border: '1px solid rgba(255, 255, 255, 0.5)',
//     backdropFilter: 'blur(10px)'
//   };
  
//   const cardTitleStyle = {
//     fontSize: '1.2rem',
//     fontWeight: '600',
//     color: '#1a1a1a',
//     marginBottom: '1rem',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '0.5rem'
//   };
  
//   const btnStyle = { 
//     backgroundColor: '#3b82f6', 
//     color: 'white', 
//     padding: '0.75rem 1rem', 
//     borderRadius: '8px', 
//     textAlign: 'center',
//     marginBottom: '0.75rem', 
//     cursor: 'pointer', 
//     border: 'none',
//     fontSize: '0.95rem',
//     fontWeight: '500',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '0.5rem',
//     width: '100%',
//     transition: 'background-color 0.2s'
//   };
  
//   const btnHoverStyle = {
//     backgroundColor: '#2563eb'
//   };
  
//   const statusStyle = (status) => ({
//     fontSize: '0.8rem',
//     padding: '0.3rem 0.6rem',
//     borderRadius: '6px',
//     marginRight: '0.5rem',
//     fontWeight: '500',
//     backgroundColor: status === 'Open' ? '#dbeafe' : '#fef3c7',
//     color: status === 'Open' ? '#1e40af' : '#92400e',
//   });
  
//   const checkboxStyle = {
//     marginRight: '0.5rem',
//     accentColor: '#3b82f6'
//   };
  
//   const checkboxLabelStyle = {
//     fontSize: '0.9rem',
//     color: '#555',
//     display: 'flex',
//     alignItems: 'center'
//   };

//   return (
//     <div style={containerStyle}>
//       <div style={overlayStyle}></div>
//       <div style={contentWrapperStyle}>
//         <div style={headerStyle}>
//           <h1 style={titleStyle}>Welcome, {user?.name}</h1>
//           <p style={subtitleStyle}>Here's what's happening this week</p>
//         </div>

//         <div style={gridStyle}>
//           {/* Your Boards Section */}
//           <div style={cardStyle}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
//               <h2 style={cardTitleStyle}>
//                 <span style={{ fontSize: '1.4rem' }}>🗂️</span> Your Boards
//               </h2>
//               <label style={checkboxLabelStyle}>
//                 <input
//                   type="checkbox"
//                   checked={showTodayOnly}
//                   onChange={() => setShowTodayOnly(!showTodayOnly)}
//                   style={checkboxStyle}
//                 />
//                 Show only today's
//               </label>
//             </div>
//             <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
//               {filteredIssues.length > 0 ? (
//                 filteredIssues.map((i) => (
//                   <li key={i.id} style={{ 
//                     padding: '0.75rem 0', 
//                     borderBottom: '1px solid #f0f0f0',
//                     display: 'flex',
//                     flexDirection: 'column'
//                   }}>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                       <strong style={{ fontSize: '0.95rem', color: '#1a1a1a' }}>{i.title}</strong>
//                       <span style={statusStyle(i.status)}>{i.status}</span>
//                     </div>
//                     <span style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.3rem' }}>Due: {i.dueDate}</span>
//                   </li>
//                 ))
//               ) : (
//                 <li style={{ color: '#999', fontStyle: 'italic', padding: '1rem 0', textAlign: 'center' }}>No tasks found</li>
//               )}
//             </ul>
//           </div>

//           {/* Recently Viewed Section */}
//           <div style={cardStyle}>
//             <h2 style={cardTitleStyle}>
//               <span style={{ fontSize: '1.4rem' }}>🕵️</span> Recently Viewed
//             </h2>
//             <p style={{ color: '#aaa', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' }}>Feature coming soon</p>
//           </div>

//           {/* Quick Actions Section */}
//           <div style={cardStyle}>
//             <h2 style={cardTitleStyle}>
//               <span style={{ fontSize: '1.4rem' }}>⚡</span> Quick Actions
//             </h2>
//             <div style={{ display: 'flex', flexDirection: 'column', marginTop: '0.5rem' }}>
//               <button 
//                 style={btnStyle} 
//                 onMouseOver={(e) => e.target.style.backgroundColor = btnHoverStyle.backgroundColor}
//                 onMouseOut={(e) => e.target.style.backgroundColor = btnStyle.backgroundColor}
//                 onClick={() => navigate('/projects')}
//               >
//                 <span style={{ fontSize: '1.1rem' }}>📁</span> Create Project
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useEffect, useState } from 'react';
// import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';
// import { useNavigate } from 'react-router-dom';

// export default function ForYou() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(getCurrentUser());
//   const [issues, setIssues] = useState([]);
//   const [notifications, setNotifications] = useState([]);
//   const [showTodayOnly, setShowTodayOnly] = useState(false);

//   useEffect(() => {
//     listIssues().then((res) => {
//       if (Array.isArray(res)) {
//         setIssues(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setIssues(res.data);
//       } else {
//         setIssues([]);
//       }
//     });

//     listNotifs().then((res) => {
//       if (Array.isArray(res)) {
//         setNotifications(res);
//       } else if (res?.data && Array.isArray(res.data)) {
//         setNotifications(res.data);
//       } else {
//         setNotifications([]);
//       }
//     });
//   }, []);

//   const mine = Array.isArray(issues)
//     ? issues.filter((i) => i.assignee === user?.id)
//     : [];

//   const today = new Date().toISOString().slice(0, 10);
//   const thisWeek = new Date();
//   thisWeek.setDate(thisWeek.getDate() + 7);
//   const weekEnd = thisWeek.toISOString().slice(0, 10);

//   const filteredIssues = mine.filter((i) => {
//     if (!i.dueDate) return false;
//     if (showTodayOnly) return i.dueDate === today;
//     return i.dueDate >= today && i.dueDate <= weekEnd;
//   });

//   // Updated styles with light blue/cyan background color
//   const containerStyle = { 
//     padding: '2rem', 
//     fontFamily: 'Segoe UI, sans-serif', 
//     backgroundColor: '#d4e8e8',
//     minHeight: '100vh'
//   };
  
//   const headerStyle = { 
//     marginBottom: '2rem' 
//   };
  
//   const titleStyle = {
//     fontSize: '1.8rem',
//     fontWeight: '600',
//     color: '#1a1a1a',
//     marginBottom: '0.5rem'
//   };
  
//   const subtitleStyle = {
//     fontSize: '1rem',
//     color: '#666',
//     margin: 0
//   };
  
//   const gridStyle = { 
//     display: 'grid', 
//     gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
//     gap: '1.5rem' 
//   };
  
//   const cardStyle = { 
//     background: '#fff', 
//     borderRadius: '12px', 
//     padding: '1.5rem', 
//     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//     border: '1px solid #eaeaea'
//   };
  
//   const cardTitleStyle = {
//     fontSize: '1.2rem',
//     fontWeight: '600',
//     color: '#1a1a1a',
//     marginBottom: '1rem',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '0.5rem'
//   };
  
//   const btnStyle = { 
//     backgroundColor: '#3b82f6', 
//     color: 'white', 
//     padding: '0.75rem 1rem', 
//     borderRadius: '8px', 
//     textAlign: 'center',
//     marginBottom: '0.75rem', 
//     cursor: 'pointer', 
//     border: 'none',
//     fontSize: '0.95rem',
//     fontWeight: '500',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '0.5rem',
//     width: '100%',
//     transition: 'background-color 0.2s'
//   };
  
//   const btnHoverStyle = {
//     backgroundColor: '#2563eb'
//   };
  
//   const statusStyle = (status) => ({
//     fontSize: '0.8rem',
//     padding: '0.3rem 0.6rem',
//     borderRadius: '6px',
//     marginRight: '0.5rem',
//     fontWeight: '500',
//     backgroundColor: status === 'Open' ? '#dbeafe' : '#fef3c7',
//     color: status === 'Open' ? '#1e40af' : '#92400e',
//   });
  
//   const checkboxStyle = {
//     marginRight: '0.5rem',
//     accentColor: '#3b82f6'
//   };
  
//   const checkboxLabelStyle = {
//     fontSize: '0.9rem',
//     color: '#555',
//     display: 'flex',
//     alignItems: 'center'
//   };

//   return (
//     <div style={containerStyle}>
//       <div>
//         <div style={headerStyle}>
//           <h1 style={titleStyle}>Welcome, {user?.name}</h1>
//           <p style={subtitleStyle}>Here's what's happening this week</p>
//         </div>

//         <div style={gridStyle}>
//           {/* Your Boards Section */}
//           <div style={cardStyle}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
//               <h2 style={cardTitleStyle}>
//                 <span style={{ fontSize: '1.4rem' }}>🗂️</span> Your Boards
//               </h2>
//               <label style={checkboxLabelStyle}>
//                 <input
//                   type="checkbox"
//                   checked={showTodayOnly}
//                   onChange={() => setShowTodayOnly(!showTodayOnly)}
//                   style={checkboxStyle}
//                 />
//                 Show only today's
//               </label>
//             </div>
//             <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
//               {filteredIssues.length > 0 ? (
//                 filteredIssues.map((i) => (
//                   <li key={i.id} style={{ 
//                     padding: '0.75rem 0', 
//                     borderBottom: '1px solid #f0f0f0',
//                     display: 'flex',
//                     flexDirection: 'column'
//                   }}>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                       <strong style={{ fontSize: '0.95rem', color: '#1a1a1a' }}>{i.title}</strong>
//                       <span style={statusStyle(i.status)}>{i.status}</span>
//                     </div>
//                     <span style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.3rem' }}>Due: {i.dueDate}</span>
//                   </li>
//                 ))
//               ) : (
//                 <li style={{ color: '#999', fontStyle: 'italic', padding: '1rem 0', textAlign: 'center' }}>No tasks found</li>
//               )}
//             </ul>
//           </div>

//           {/* Recently Viewed Section */}
//           <div style={cardStyle}>
//             <h2 style={cardTitleStyle}>
//               <span style={{ fontSize: '1.4rem' }}>🕵️</span> Recently Viewed
//             </h2>
//             <p style={{ color: '#aaa', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' }}>Feature coming soon</p>
//           </div>

//           {/* Quick Actions Section */}
//           <div style={cardStyle}>
//             <h2 style={cardTitleStyle}>
//               <span style={{ fontSize: '1.4rem' }}>⚡</span> Quick Actions
//             </h2>
//             <div style={{ display: 'flex', flexDirection: 'column', marginTop: '0.5rem' }}>
//               <button 
//                 style={btnStyle} 
//                 onMouseOver={(e) => e.target.style.backgroundColor = btnHoverStyle.backgroundColor}
//                 onMouseOut={(e) => e.target.style.backgroundColor = btnStyle.backgroundColor}
//                 onClick={() => navigate('/projects')}
//               >
//                 <span style={{ fontSize: '1.1rem' }}>📁</span> Create Project
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }












import React, { useEffect, useState } from 'react';
import { getCurrentUser, listIssues, listNotifs } from '../../services/mockApi';
import { useNavigate } from 'react-router-dom';

export default function ForYou() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());
  const [issues, setIssues] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showTodayOnly, setShowTodayOnly] = useState(false);

  useEffect(() => {
    listIssues().then((res) => {
      if (Array.isArray(res)) {
        setIssues(res);
      } else if (res?.data && Array.isArray(res.data)) {
        setIssues(res.data);
      } else {
        setIssues([]);
      }
    });

    listNotifs().then((res) => {
      if (Array.isArray(res)) {
        setNotifications(res);
      } else if (res?.data && Array.isArray(res.data)) {
        setNotifications(res.data);
      } else {
        setNotifications([]);
      }
    });
  }, []);

  const mine = Array.isArray(issues)
    ? issues.filter((i) => i.assignee === user?.id)
    : [];

  const today = new Date().toISOString().slice(0, 10);
  const thisWeek = new Date();
  thisWeek.setDate(thisWeek.getDate() + 7);
  const weekEnd = thisWeek.toISOString().slice(0, 10);

  const filteredIssues = mine.filter((i) => {
    if (!i.dueDate) return false;
    if (showTodayOnly) return i.dueDate === today;
    return i.dueDate >= today && i.dueDate <= weekEnd;
  });

  // Updated styles with light cyan background color matching screenshot
  const containerStyle = { 
    padding: '2rem', 
    fontFamily: 'Segoe UI, sans-serif', 
    // backgroundColor: '#c8e3e3',
      backgroundColor: '#D0F0F4',
    minHeight: '100vh'
  };
  
  const headerStyle = { 
    marginBottom: '2rem' 
  };
  
  const titleStyle = {
    fontSize: '1.8rem',
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: '0.5rem'
  };
  
  const subtitleStyle = {
    fontSize: '1rem',
    color: '#666',
    margin: 0
  };
  
  const gridStyle = { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
    gap: '1.5rem' 
  };
  
  const cardStyle = { 
    background: '#fff', 
    borderRadius: '12px', 
    padding: '1.5rem', 
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    border: '1px solid #eaeaea'
  };
  
  const cardTitleStyle = {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };
  
  const btnStyle = { 
    backgroundColor: '#3b82f6', 
    color: 'white', 
    padding: '0.75rem 1rem', 
    borderRadius: '8px', 
    textAlign: 'center',
    marginBottom: '0.75rem', 
    cursor: 'pointer', 
    border: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    width: '100%',
    transition: 'background-color 0.2s'
  };
  
  const btnHoverStyle = {
    backgroundColor: '#2563eb'
  };
  
  const statusStyle = (status) => ({
    fontSize: '0.8rem',
    padding: '0.3rem 0.6rem',
    borderRadius: '6px',
    marginRight: '0.5rem',
    fontWeight: '500',
    backgroundColor: status === 'Open' ? '#dbeafe' : '#fef3c7',
    color: status === 'Open' ? '#1e40af' : '#92400e',
  });
  
  const checkboxStyle = {
    marginRight: '0.5rem',
    accentColor: '#3b82f6'
  };
  
  const checkboxLabelStyle = {
    fontSize: '0.9rem',
    color: '#555',
    display: 'flex',
    alignItems: 'center'
  };

  return (
    <div style={containerStyle}>
      <div>
        <div style={headerStyle}>
          <h1 style={titleStyle}>Welcome, {user?.name}</h1>
          <p style={subtitleStyle}>Here's what's happening this week</p>
        </div>

        <div style={gridStyle}>
          {/* Your Boards Section */}
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h2 style={cardTitleStyle}>
                <span style={{ fontSize: '1.4rem' }}>🗂️</span> Your Boards
              </h2>
              <label style={checkboxLabelStyle}>
                <input
                  type="checkbox"
                  checked={showTodayOnly}
                  onChange={() => setShowTodayOnly(!showTodayOnly)}
                  style={checkboxStyle}
                />
                Show only today's
              </label>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {filteredIssues.length > 0 ? (
                filteredIssues.map((i) => (
                  <li key={i.id} style={{ 
                    padding: '0.75rem 0', 
                    borderBottom: '1px solid #f0f0f0',
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <strong style={{ fontSize: '0.95rem', color: '#1a1a1a' }}>{i.title}</strong>
                      <span style={statusStyle(i.status)}>{i.status}</span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.3rem' }}>Due: {i.dueDate}</span>
                  </li>
                ))
              ) : (
                <li style={{ color: '#999', fontStyle: 'italic', padding: '1rem 0', textAlign: 'center' }}>No tasks found</li>
              )}
            </ul>
          </div>

          {/* Recently Viewed Section */}
          <div style={cardStyle}>
            <h2 style={cardTitleStyle}>
              <span style={{ fontSize: '1.4rem' }}>🕵️</span> Recently Viewed
            </h2>
            <p style={{ color: '#aaa', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' }}>Feature coming soon</p>
          </div>

          {/* Quick Actions Section */}
          <div style={cardStyle}>
            <h2 style={cardTitleStyle}>
              <span style={{ fontSize: '1.4rem' }}>⚡</span> Quick Actions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '0.5rem' }}>
              <button 
                style={btnStyle} 
                onMouseOver={(e) => e.target.style.backgroundColor = btnHoverStyle.backgroundColor}
                onMouseOut={(e) => e.target.style.backgroundColor = btnStyle.backgroundColor}
                onClick={() => navigate('/projects')}
              >
                <span style={{ fontSize: '1.1rem' }}>📁</span> Create Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}