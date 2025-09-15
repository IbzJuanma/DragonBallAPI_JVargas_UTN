import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ 
  searchTerm, 
  onSearchChange, 
  onSearch, 
  onClear,
  isSearching = false,
  resultsCount = 0 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    }
  };

  return (
    <div className="max-w-md mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        
        <input
          type="text"
          placeholder="Buscar personajes de Dragon Ball..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="block w-full pl-10 pr-20 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-colors"
        />
        
        {/* Botón para limpiar búsqueda */}
        {searchTerm && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-16 flex items-center pr-2 text-gray-400 hover:text-gray-600"
            aria-label="Limpiar búsqueda"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        
        <button
          type="submit"
          className="absolute inset-y-0 right-0 px-4 bg-orange-500 text-white rounded-r-md hover:bg-orange-600 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
          disabled={!searchTerm.trim()}
        >
          Buscar
        </button>
      </form>
      
      {/* Mostrar resultados de búsqueda */}
      {isSearching && (
        <div className="mt-2 text-sm text-gray-600 text-center">
          {resultsCount > 0 ? (
            <span>Se encontraron {resultsCount} personaje{resultsCount !== 1 ? 's' : ''}</span>
          ) : (
            <span className="text-red-600">No se encontraron personajes</span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;