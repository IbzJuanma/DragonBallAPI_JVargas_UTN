import React from 'react';
import useCharacters from './hooks/useCharacters';
import SearchBar from './components/SearchBar';
import CharacterGrid from './components/CharacterGrid';

const App = () => {
  const backgroundImage = 'https://i.imgur.com/78v0bNK.jpeg';
  
  const {
    filteredCharacters,
    searchTerm,
    loading,
    error,
    isSearching,
    handleSearchTermChange,
    handleSearch,
    clearSearch,
    loadAllCharacters
  } = useCharacters();

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'contain',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        paddingTop: '2rem',
        paddingBottom: '2rem'
      }}
    >
      {/* Overlay para el fondo porque no se ve una mrd */}
      <div 
        className="absolute inset-0 bg-black"
        style={{ opacity: 0.3 }}
      ></div>
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
            Dragon Ball Z API - UTN
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto drop-shadow-lg">
            Buscá personajes de dragon ball picados
          </p>
        </header>

        {/* Barra de busqueda */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={handleSearchTermChange}
          onSearch={handleSearch}
          onClear={clearSearch}
          isSearching={isSearching}
          resultsCount={filteredCharacters.length}
        />

        {/* Mensaje de Errorr */}
        {error && (
          <div className="max-w-md mx-auto mb-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
            <p className="text-center">
              <strong>Error:</strong> {error}
            </p>
            <button 
              onClick={() => loadAllCharacters()}
              className="mt-2 text-red-800 underline hover:no-underline"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Grid de Personajes */}
        <CharacterGrid
          characters={filteredCharacters}
          loading={loading}
          isSearching={isSearching}
        />

        {/* Indicador de cARga */}
        {loading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            <span className="ml-3 text-white text-lg drop-shadow-lg">Cargando personajes...</span>
          </div>
        )}

        {/* Mensaje al no encontrar pj's */}
        {!loading && isSearching && filteredCharacters.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">😢</div>
            <h3 className="text-2xl text-white mb-2 drop-shadow-lg">No se encontraron personajes</h3>
            <p className="text-white mb-4 drop-shadow-lg">
              Poné bien el nombre wachin
            </p>
            <button
              onClick={clearSearch}
              className="px-6 py-2 bg-white text-orange-500 rounded-md hover:bg-gray-100 transition-colors"
            >
              Ver todos los personajes
            </button>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-white/30">
          <p className="text-white drop-shadow-lg">
            Fede aprobé?
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;