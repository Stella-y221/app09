import { createContext } from "react";
// import { createContext, useState, useContext } from "react";

export const TestContext = createContext();

// export function TestProvider({ children }) {
//   const [test, setTest] = useState(true);
//   const [theme, setTheme] = useState("claro");

//   const changeTest = () => {
//     setTest(test ? false : true);
//   };

//   const changeTheme = () => {
//     setTheme(theme === "claro" ? "escuro" : "claro");
//   };

//   const thememode =
//     theme === "claro"
//       ? "bg-purple-950 text-purple-50"
//       : "bg-purple-50 text-purple-950";

//   return (
//     <TestContext.Provider value={{ test, changeTest, theme, changeTheme }}>
//       <div
//         className={`min-h-screen transition-colors duration-300 ${thememode}`}
//       >
//         {children}
//       </div>
//     </TestContext.Provider>
//   );
// }

// export function useTest() {
//   return useContext(TestContext);
// }
