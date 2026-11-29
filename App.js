import React from "react";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { MedicineProvider } from "./src/context/MedicineContext";

export default function App() {
  return (
    <MedicineProvider>
      <AppNavigator />
    </MedicineProvider>
  );
}
