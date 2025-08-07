import React, { useState } from "react";
import PetForm from "./PetForm";
import PetCard from "./PetCard";

function App() {
  const [pets, setPets] = useState([]); // start with empty pet list

  function handleAddPet(newPet) {
    // Add new pet to the list (without changing the old list directly)
    setPets([...pets, newPet]);
  }

  return (
    <div className="App">
      <h1> Pet Adoption Center </h1>

      {/* PetForm lets user add a pet */}
      <PetForm onAddPet={handleAddPet} />

      {/* Show one PetCard for each pet */}
      <div className="pet-list">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}

export default App;
