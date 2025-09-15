import React from 'react';
import CharacterCard from './CharacterCard';

const CharacterGrid = ({ characters, loading = false }) => {

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {characters.map((character, index) => (
          <div key={character.id || index}>
            <CharacterCard character={character} />
          </div>
        ))}
      </div>
      
      {loading && (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <span className="ml-2 text-white">Cargando más personajes...</span>
        </div>
      )}
      
    </div>
  );
};

export default CharacterGrid;