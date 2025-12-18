import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { images } from '@/constants/images'
import MovieCards from '@/components/MovieCards'
import { useRouter } from 'expo-router'
import useFetch from '@/services/useFetch'
import { fetchMovies } from '@/services/api'
import { icons } from '@/constants/icons'
import SerachBar from '@/components/SerachBar'

const search = () => {

  const [searchQuery, setSearchQuery] = useState('')

  const router = useRouter()

  const {
    data: movies,
    loading,
    error,
    refetch: loadMovies,
    reset,
  } = useFetch(() => fetchMovies({
    query: searchQuery
  }), false)


  useEffect(() => {
    const timeOut = setTimeout(async () => {
      if (searchQuery.trim()){
        await loadMovies();
      } else {
        reset()
      } 
},500) 

return  () => clearTimeout(timeOut)
  },[searchQuery]) 

return (
  <View style={styles.container}>

    <Image source={images.bg} style={styles.image} resizeMode='cover' />

    <FlatList
      data={movies}
      renderItem={({ item }) => <MovieCards {...item} />}
      keyExtractor={item => item.id.toString()}

      style={{ paddingHorizontal: 20 }}
      numColumns={3}
      columnWrapperStyle={{
        justifyContent: 'center',
        gap: 16,
        marginVertical: 16
      }}
      contentContainerStyle={{ paddingBottom: 100 }}
      ListHeaderComponent={

        <>
          <View style={styles.headercomponent}>
            <Image source={icons.logo} style={styles.logo} />
          </View>

          <View style={{ marginVertical: 20 }}>
            <SerachBar
              placeholder='Search movies...'
              value={searchQuery}
              onChangeText={(text: string) => setSearchQuery(text)}
              editable={true}
            />
          </View>

          {loading && (
            <ActivityIndicator size='large' color='#0000ff' style={{ marginVertical: 12 }} />
          )}

          {error && (
            <Text style={styles.errorMessage}>
              Error :{error.message}
            </Text>
          )}

          {loading && !error && searchQuery.trim() && movies?.length > 0 && (

            <Text style={styles.searchTermContainer}>
              Search Results for {' '}
              <Text style={styles.searchTerm}> {searchQuery}</Text>
            </Text>
          )}


        
        </>
      }

      ListEmptyComponent={
        !loading && !error ? (

        <View style={styles.ErrorComponent} >
          <Text style={styles.errorText}>
            {searchQuery.trim() ? 'No movies found' : 'Search for a movie'}
          </Text>

        </View>
        ) : null 


      }
    />


  </View>
)
}

export default search

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'black',
  },

  image: {
    flex: 1,
    position: 'absolute',
    width: "100%",
    zIndex: 0,
  },

  headercomponent: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 80,
  },

  logo: {
    width: 48,
    height: 40,
  },

  errorMessage: {
    paddingHorizontal: 20,
    marginVertical: 12,
    color: '#ef4444',
  },

  searchTermContainer: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white'
  },

  searchTerm: {
    color: '#a855f7'
  },

  ErrorComponent : {
    marginTop:40,
    paddingHorizontal: 20,
  },
  
  errorText : {
    textAlign:'center',
    color:'#6B7280',
  }


})