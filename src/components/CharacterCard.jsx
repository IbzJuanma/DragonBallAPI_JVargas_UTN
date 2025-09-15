import React from 'react';

const CharacterCard = ({ character }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-full h-64 bg-gray-100">
        <img 
          src={character.image || '/api/placeholder/300/400'} 
          alt={character.name}
          className="w-full h-full object-contain bg-gradient-to-b from-blue-50 to-orange-50"
          onError={(e) => {
            e.target.src = '/api/placeholder/300/400';
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 truncate">{character.name}</h3>
        {character.race && (
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-medium">Raza:</span> {character.race}
          </p>
        )}
        {character.gender && (
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-medium">Género:</span> {character.gender}
          </p>
        )}
        {character.ki && character.ki !== "unknown" && (
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-medium">Ki:</span> {character.ki}
          </p>
        )}
        {character.maxKi && character.maxKi !== "unknown" && (
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-medium">Ki Máximo:</span> {character.maxKi}
          </p>
        )}
        {character.affiliation && (
          <p className="text-sm text-gray-600 mb-2">
            <span className="font-medium">Afiliación:</span> {character.affiliation}
          </p>
        )}
        {character.description && (
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {character.description}
          </p>
        )}
      </div>
    </div>
  );
};

export default CharacterCard;