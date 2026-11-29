import React, { createContext, useContext, useState } from "react";

const MedicineContext = createContext(null);

const initialMedicines = [
  {
    id: "sample-1",
    name: "Aspirin",
    dosage: "1 tablet",
    type: "Tablet",
    frequency: "Once daily",
    time: "08:00 AM",
    date: "2026-11-29",
    notes: "",
  },
  {
    id: "sample-2",
    name: "Metformin",
    dosage: "1 tablet",
    type: "Tablet",
    frequency: "Once daily",
    time: "12:00 PM",
    date: "2026-11-29",
    notes: "",
  },
];

export const MedicineProvider = ({ children }) => {
  const [medicines, setMedicines] = useState(initialMedicines);

  const addMedicine = (medicine) => {
    setMedicines((current) => [
      ...current,
      { ...medicine, id: `${Date.now()}-${Math.random()}` },
    ]);
  };

  const updateMedicine = (id, updated) => {
    setMedicines(current => current.map(m => (m.id === id ? { ...m, ...updated } : m)));
  };

  const deleteMedicine = (id) => {
    setMedicines(current => current.filter(m => m.id !== id));
  };

  return (
    <MedicineContext.Provider value={{ medicines, addMedicine, updateMedicine, deleteMedicine }}>
      {children}
    </MedicineContext.Provider>
  );
};

export const useMedicines = () => {
  const context = useContext(MedicineContext);

  if (!context) {
    throw new Error("useMedicines must be used inside MedicineProvider");
  }

  return context;
};
