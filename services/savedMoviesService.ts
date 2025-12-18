import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_MOVIES_KEY = 'SAVED_MOVIES';

export interface SavedMovie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
}

export const saveMovie = async (movie: SavedMovie) => {
  try {
    const savedMovies = await getSavedMovies();
    const updatedMovies = [...savedMovies, movie];
    await AsyncStorage.setItem(SAVED_MOVIES_KEY, JSON.stringify(updatedMovies));
    return true;
  } catch (error) {
    console.error('Error saving movie:', error);
    return false;
  }
};

export const removeMovie = async (movieId: number) => {
  try {
    const savedMovies = await getSavedMovies();
    const updatedMovies = savedMovies.filter(movie => movie.id !== movieId);
    await AsyncStorage.setItem(SAVED_MOVIES_KEY, JSON.stringify(updatedMovies));
    return true;
  } catch (error) {
    console.error('Error removing movie:', error);
    return false;
  }
};

export const getSavedMovies = async (): Promise<SavedMovie[]> => {
  try {
    const savedMovies = await AsyncStorage.getItem(SAVED_MOVIES_KEY);
    return savedMovies ? JSON.parse(savedMovies) : [];
  } catch (error) {
    console.error('Error getting saved movies:', error);
    return [];
  }
};

export const isMovieSaved = async (movieId: number): Promise<boolean> => {
  try {
    const savedMovies = await getSavedMovies();
    return savedMovies.some(movie => movie.id === movieId);
  } catch (error) {
    console.error('Error checking if movie is saved:', error);
    return false;
  }
};