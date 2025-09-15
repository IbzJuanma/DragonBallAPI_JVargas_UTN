import { useState, useEffect, useCallback } from 'react';

const useCharacters = () => {
  const [allCharacters, setAllCharacters] = useState([]);
  const [filteredCharacters, setFilteredCharacters] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [totalItems, setTotalItems] = useState(0);

  const API_BASE = 'https://dragonball-api.com/api/characters';

  // Función para hacer fetch con el timeout
  const fetchWithTimeout = async (url, timeout = 5000) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  };

  // Cargar personajes desde la API picada
  const fetchCharactersFromAPI = useCallback(async (page = 1) => {
    try {
      const url = `${API_BASE}?page=${page}&limit=10`;
      console.log('Fetching:', url);
      
      const response = await fetchWithTimeout(url, 5000);
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('API Response:', data);
      
      return {
        characters: data.items || [],
        meta: data.meta || {}
      };
    } catch (err) {
      console.error('Error fetching characters:', err);
      throw err;
    }
  }, []);

  // Cargar TODOS los personajes al inicio
  const loadAllCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);
    let allChars = [];
    let page = 1;
    let hasMorePages = true;

    try {
      while (hasMorePages) {
        const { characters: newCharacters, meta } = await fetchCharactersFromAPI(page);
        allChars = [...allChars, ...newCharacters];
        
        const currentPage = meta.currentPage || 1;
        const totalPages = meta.totalPages || 1;
        hasMorePages = currentPage < totalPages;
        page++;
        
        // Evitar loop infinito
        if (page > 50) break; // máximo 50 páginas
      }
      
      setAllCharacters(allChars);
      setFilteredCharacters(allChars);
      setTotalItems(allChars.length);
      
    } catch (err) {
      setError(err.message || 'Error al cargar los personajes');
    } finally {
      setLoading(false);
    }
  }, [fetchCharactersFromAPI]);

  // Filtrar personajes localmente - SOLO POR NOMBRE
  const filterCharacters = useCallback((characters, search) => {
    if (!search.trim()) return characters;
    
    const searchLower = search.toLowerCase().trim();
    return characters.filter(character => {
      const name = character.name?.toLowerCase() || '';
      return name.includes(searchLower);
    });
  }, []);

  // Manejar cambios en el input de búsqueda
  const handleSearchTermChange = useCallback((value) => {
    setSearchTerm(value);
    
    if (value.trim()) {
      setIsSearching(true);
      const filtered = filterCharacters(allCharacters, value);
      setFilteredCharacters(filtered);
    } else {
      setIsSearching(false);
      setFilteredCharacters(allCharacters);
    }
  }, [allCharacters, filterCharacters]);

  // Buscar personajes (para el botón de búsqueda)
  const handleSearch = useCallback(() => {
    if (searchTerm.trim()) {
      setIsSearching(true);
      const filtered = filterCharacters(allCharacters, searchTerm);
      setFilteredCharacters(filtered);
    } else {
      setIsSearching(false);
      setFilteredCharacters(allCharacters);
    }
  }, [searchTerm, allCharacters, filterCharacters]);

  // Limpiar búsqueda
  const clearSearch = useCallback(() => {
    setSearchTerm('');
    setIsSearching(false);
    setFilteredCharacters(allCharacters);
  }, [allCharacters]);

  // Cargar datos iniciales - TODOS los personajes
  useEffect(() => {
    loadAllCharacters();
  }, [loadAllCharacters]);


  // Quien me mandó a estudiar programación?


  return {
    // Estados
    allCharacters,
    filteredCharacters,
    searchTerm,
    loading,
    error,
    isSearching,
    totalItems,
    
    // Funciones
    handleSearchTermChange,
    handleSearch,
    clearSearch,
    loadAllCharacters
  };
};

export default useCharacters;