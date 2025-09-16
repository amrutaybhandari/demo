import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

//------------------With JSX DOM--------------------------------
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

//------------------Without JSX DOM--------------------------------
//Create First Element
 const element = React.createElement(
   'div',{className: 'mydiv' },
   React.createElement('h1', {id:"head"}, 'Hello, All!'),
   React.createElement('p', null, 'Welcome to ITVEDANT.'),
   React.createElement('p', null, 'Bye Bye.')
 );
 const root = ReactDOM.createRoot(document.getElementById('root'));
 root.render(element);



//---------Difference between Actual DOM and Virtual DOM--------------------------------------

// const root1=document.getElementById('root1');  //Actual DOM
// const root2=ReactDOM.createRoot(document.getElementById('root2')); 
// //Virtual DOM

// // //Accessing Actual DOM 
// setInterval(()=>{
//    root1.innerHTML = `
//    <div>
//     <h1>Hello Actual DOM</h1>
//     <b>${new Date().toLocaleTimeString()}</b>
//   </div>`;
// //Accessing Virtual DOM
// root2.render(
//   <div>
//     <h1>Hello Virtual DOM</h1>
//     <p>${new Date().toLocaleTimeString()}</p>
//   </div>
// );
// },
// 1000);







// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
