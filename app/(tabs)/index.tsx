import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'
import SerachBar from '@/components/SerachBar'
import { useRouter } from 'expo-router'
import useFetch from '@/services/useFetch'
import { fetchMovies } from '@/services/api'
import MovieCards from '@/components/MovieCards'


const index = () => {
  const router = useRouter()

const {
  data : movies ,
  loading : moviesLoading,
  error :moviesError
} = useFetch(() => fetchMovies({
  query : ''
}))

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.imagebackground}/>

      <ScrollView style={styles.Scrollcontainer} showsVerticalScrollIndicator={false} contentContainerStyle={{minHeight:"100%",paddingBottom:10}}>

<Image source={icons.logo} style={styles.scrollviewImageContainer}/>

{moviesLoading ? (
  <ActivityIndicator
  size ="large"
  color={'#0000ff'}
  style={{marginTop:40 ,alignSelf:'center'}}
  />

) : moviesError ? (
  <Text>Error : {moviesError?.message} </Text>

) : (
 
<View style={{flex:1, marginTop:20}}>

<SerachBar
onPress={() => router.push('/search')}
placeholder="Search for a movie"
/>
<>

<Text style={{fontSize:18 , fontWeight:'bold', marginTop:20, marginBottom: 12, color:'#FFFFFF'}}>Latest Movies</Text>

<FlatList
data={movies}
keyExtractor={item => item.id.toString()}
renderItem={({item}) => (

  <MovieCards
  {...item}
  />
)}
numColumns={3}
columnWrapperStyle={{
  justifyContent:'flex-start',
  gap:20,
  paddingBottom :10,
  paddingRight:5,
}}

style={{marginTop:8 , paddingBottom:128}}
scrollEnabled={false}
/>

</>

</View>
)
}

      </ScrollView>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container : {
    flex:1,
    backgroundColor:'#000000'
  },
  imagebackground : {
    position: 'absolute',
    width: '100%',
    height:'100%',
    zIndex:0,
  },

  Scrollcontainer : {
    flex:1,
    paddingHorizontal: 16,
  },

  scrollviewImageContainer : {
    width: 48,
    height: 40,
    marginTop:80,
    marginBottom:20,
    alignSelf:'center',
  }
})
