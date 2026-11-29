// // App.js – entry point that launches navigation flow
// import React from "react";
// import { Provider as PaperProvider } from "react-native-paper";
// import { LightTheme } from "./src/constants/theme";
// import { AppNavigator } from "./src/navigation/AppNavigator";

// export default function App() {
//   return (
//     <PaperProvider theme={LightTheme}>
//       <AppNavigator />
//     </PaperProvider>
//   );
// }

import React from "react";
import { AppNavigator } from "./src/navigation/AppNavigator";

export default function App() {
  return <AppNavigator />;
}