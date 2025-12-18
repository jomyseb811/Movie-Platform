import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { getSavedMovies, SavedMovie, removeMovie } from '@/services/savedMoviesService'

const saved = () => {
  const [savedMovies, setSavedMovies] = useState<SavedMovie[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadSavedMovies = async () => {
    const movies = await getSavedMovies();
    setSavedMovies(movies);
  };

  useEffect(() => {
    loadSavedMovies();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadSavedMovies();
    setRefreshing(false);
  };

  const handleRemoveMovie = async (movieId: number) => {
    await removeMovie(movieId);
    loadSavedMovies(); // Reload the list
  };

  const renderMovieItem = ({ item }: { item: SavedMovie }) => (
    <View style={styles.movieItem}>
      <Image 
        source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }} 
        style={styles.moviePoster} 
      />
      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle}>{item.title}</Text>
        <Text style={styles.movieYear}>{item.release_date?.split('-')[0] || 'N/A'}</Text>
      </View>
      <TouchableOpacity 
        style={styles.removeButton} 
        onPress={() => handleRemoveMovie(item.id)}
      >
        <Image source={icons.save} style={[styles.removeIcon, { tintColor: '#EF4444' }]} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.image} resizeMode='cover'/>
      <View style={styles.header}>
        <Image style={styles.icon} source={icons.save}/>
        <Text style={styles.text}> Saved Movies</Text>
      </View>
      
      {savedMovies.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No saved movies yet</Text>
        </View>
      ) : (
        <FlatList
          data={savedMovies}
          renderItem={renderMovieItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
      )}
    </View>
  )
}

export default saved
const styles = StyleSheet.create({
  container : {
    flex:1,
    backgroundColor:'black',
  },

  header: {
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginTop: 20,
    marginBottom: 20,
  },

  icon:{
  width:40,
  height:40,
  tintColor:'#fff'
  },

  text:{
    color:'#6B7280',
    fontSize:16,
  },

  image:{
    flex:1,
    position:'absolute',
    width:'100%',
    zIndex:0,
  },

  listContainer: {
    paddingTop: 20,
    paddingBottom: 100,
  },

  movieItem: {
    flexDirection: 'row',
    backgroundColor: '#1F2937',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },

  moviePoster: {
    width: 80,
    height: 120,
    borderRadius: 4,
  },

  movieInfo: {
    flex: 1,
    marginLeft: 15,
  },

  movieTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  movieYear: {
    color: '#9CA3AF',
    fontSize: 14,
  },

  removeButton: {
    padding: 10,
  },

  removeIcon: {
    width: 24,
    height: 24,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -100,
  },

  emptyText: {
    color: '#6B7280',
    fontSize: 16,
  }
})