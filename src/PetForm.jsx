import React, { useState } from "react";

function PetForm({ onAddPet }) {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [age, setAge] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // prevent page reload

    const newPet = {
      id: Date.now(), // unique ID 
      name,
      species,
      age
    };

    // Call the parent function to add the new pet
    onAddPet(newPet);
    // Reset form fields
    setName("");
    setSpecies("");
    setAge("");
  }
    return (
     <form onSubmit={handleSubmit} className="pet-form">

        <input 
            type="text" 
            placeholder="Pet Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
        />
        <input
            type="text"
            placeholder="Species"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            required
        />
        <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
        />
        <button type="submit">Add Pet</button>
    </form>
  );
}
export default PetForm;