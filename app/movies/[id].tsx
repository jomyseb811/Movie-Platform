import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import useFetch from '@/services/useFetch'
import { fetchMovieDetails } from '@/services/api'
import { icons } from '@/constants/icons'
import { saveMovie, isMovieSaved, removeMovie } from '@/services/savedMoviesService'
interface MovieInfoProps{
  label : string,
  value? : string | number | null
}

const MovieInfo = ({label , value } : MovieInfoProps) => (
  <View style={styles.infoContainer}>

<Text style={styles.infoText}>{label}</Text>

<Text style={styles.value}>{value|| 'N/A'}</Text>
  </View>
)

const Details= () => {
  const route = useRouter()
    const {id} = useLocalSearchParams()
    const [isSaved, setIsSaved] = useState(false);

    const {data : movie , loading} = useFetch(() => 
      fetchMovieDetails (id as string))

    useEffect(() => {
      const checkIfSaved = async () => {
        if (movie?.id) {
          const saved = await isMovieSaved(movie.id);
          setIsSaved(saved);
        }
      };
      checkIfSaved();
    }, [movie?.id]);

    const handleSaveMovie = async () => {
      if (movie) {
        const movieData = {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          release_date: movie.release_date
        };
        
        if (isSaved) {
          // Remove movie
          await removeMovie(movie.id);
          setIsSaved(false);
        } else {
          // Save movie
          await saveMovie(movieData);
          setIsSaved(true);
        }
      }
    };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{paddingBottom:80 ,}}>
        
<View>
  <Image
  style={styles.image}
  source={{uri : `https://image.tmdb.org/t/p/w500${movie?.poster_path}`} />
  <TouchableOpacity style={styles.saveButton} onPress={handleSaveMovie}>
    <Image 
      source={isSaved ? icons.saveFilled : icons.save} 
      style={styles.saveIcon} 
    />
  </TouchableOpacity>
</View>

<View style={styles.title}>
<Text style={styles.titleText}>{movie?.title}</Text>
</View>

<View style={styles.releaseDateContainer}>
  <Text style={{color:'#E5E7EB', fontSize:14}}>{movie?.release_date?.split('-')[0]}</Text>

  <Text style={{color:'#E5E7EB' , fontSize:14}}>{movie?.runtime}m</Text>
</View>

<View style={styles.ratingContainer}>

  <Image source={icons.star} style={{width:16, height:16}}/>
  <Text style={styles.rating}>
    {Math.round(movie?.vote_average ?? 0)}/10
  </Text>

  <Text style={{fontSize:14, color:'#E5E7EB'}}>
   ( {movie?.vote_count} votes)
  </Text>
</View>

<View style={{marginLeft:20}}>

<MovieInfo label="Overview" value={movie?.overview}/>
<MovieInfo label='Genres' value={movie?.genres.map((g) => g?.name).join(' - ') || 'N/A'}/>
</View>

  <View style={{flex:1, flexDirection:'row', width:'50%', justifyContent:'space-between', marginLeft:20}}>

  <MovieInfo label='Budget' value={`$${movie?.budget ?? 0 / 1_000_000} million`}/>
  <MovieInfo label='Revenue' value={`$${Math.round(movie?.revenue ?? 0)/ 1_000_000}`}/>
  </View>
  <MovieInfo label='Production companies' value={movie?.production_companies.map((c) => c.name).join('-') || 'N/A'}/>

      </ScrollView>

      <TouchableOpacity style={styles.backButton} onPress={()=> route.back()}>
       <Image source={icons.arrow} style={styles.backbuttonImage}/>
       <Text style={{color:'white',fontSize:16, fontWeight:600}}>Go back</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Details
const styles = StyleSheet.create({

  container : {
    flex:1,
  backgroundColor: '#000',
  },

  image:{
    width:'100%',
    height:500,
  },

  saveButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 50,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  saveIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },

  title:{
    flexDirection:'column',
    alignItems:'flex-start',
    justifyContent:'center',
    marginTop:20,
    paddingHorizontal:20
  },

  titleText:{
    color:'white',
    fontWeight:'bold',
    fontSize:20,
  },

  releaseDateContainer: {
 flexDirection:'row',
 alignItems:'center',
 marginTop:8,
 gap:10,
  paddingHorizontal:20

  },

  ratingContainer : {
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:'#1F2937',
    borderRadius:8,
    marginLeft:20,
    marginTop:8,
    paddingHorizontal:8,
    paddingVertical:4,
    alignSelf:'flex-start',
  },

  rating:{
    fontWeight:'bold',
    fontSize:14,
    color:'white',
    marginRight:4,
    },

    infoContainer:{
      flexDirection:'column',
      alignItems:'flex-start',
      justifyContent:'flex-start',
      marginTop:20,
      gap:10
    },

    infoText:{
      color:'#E5E7EB',
      fontWeight:'normal',
      fontSize:14,
    },

    value:{
      color:'#F3F4F6',
      fontWeight:'bold',
      fontSize:14,
      marginLeft:20
    },

    backbuttonImage : {
   width:20,
   height:20,
   marginRight:4,
   marginTop:2,
   transform:[{rotate:'180deg'}]
    },

    backButton:{
      position:'absolute',
      bottom:20,
      marginHorizontal:20,
      left:0,
      right:0,
      backgroundColor:'#FF00FF',
      borderRadius:8,
      paddingVertical:14,
      zIndex:50,
      flex:1,
      flexDirection:'row',
      alignItems:'center',
      justifyContent:'center',
    }
})