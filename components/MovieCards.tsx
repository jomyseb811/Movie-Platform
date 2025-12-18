import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { icons } from '@/constants/icons'

const MovieCards = ({ id , poster_path, title, vote_average, release_date,}:Movie) => {
  return (
  <Link href={`/movies/${id}`as any}asChild>
    <TouchableOpacity style={styles.linkcontainer} >
       <Image
       style={styles.image}
       source={{
        uri : poster_path
        ? `https://image.tmdb.org/t/p/w500${poster_path}`
        :'https://placehold.co/600x400/1a1a1a/ffffff.png'
       }}
       resizeMode='cover'
       />

       <Text style={styles.titleText} numberOfLines={1}>{title}</Text>

       <View style={styles.Starcontainer}>
<Image 
style={styles.starImage}
source={icons.star}
/>

<Text style={styles.RatingCount}>{Math.round(vote_average/2)}</Text>
       </View>


<View style={styles.releaseDateContainer}>
    <Text style={styles.releaseDate}>
        {release_date ?.split('-')[0]}
    </Text>

    {/* <Text style={{fontSize:12 , color:'#D1D5DB', textTransform:'uppercase'}}>
        Movie
    </Text> */}
</View>

    </TouchableOpacity>
  
  </Link>
  )
}

export default MovieCards

const styles = StyleSheet.create({
    linkcontainer : {
        width:'30%'
    },

    image : {
        width:'100%',
        height : 208,
        borderRadius:8,
        backgroundColor: 'blue'
    },

    titleText : {
        color:'white',
        fontSize:14,
        fontWeight:'bold',
        marginTop:8,
    },
     Starcontainer : {
        flexDirection:'row',
        justifyContent:'flex-start',
        alignItems:'center',
        marginRight:4,
     },

     starImage:{
        width:16,
        height :16,
     },

     RatingCount : {
        color:'white',
        fontWeight:'bold',
        fontSize: 13,
        textTransform:'uppercase',
     },
     releaseDateContainer:{
        flexDirection:'row',
        justifyContent:"space-between",
        alignItems:'center',
     },

     releaseDate : {
        fontWeight:'500',
        fontSize: 12,
        marginTop: 4,
        color:'#D1D5DB',
     }
})