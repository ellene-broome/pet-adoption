import React from "react";

function PetCard({ pet }) {
  return (
    <div className="pet-card">
      <h2>{pet.name}</h2>
      <p>Species: {pet.species}</p>
      <p>Age: {pet.age} years</p>
    </div>
  );
}
export default PetCard;