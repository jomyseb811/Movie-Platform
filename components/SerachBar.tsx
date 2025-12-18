import { Image, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons'

type Props = {
    placeholder? : string,
    onPress? : () => void,
    value ?: string,
    onChangeText? : (text: string) => void,
    editable? : boolean

}

const SerachBar = ({placeholder , onPress , value , onChangeText, editable = true } : Props) => {

  return (
    <View style={styles.container}>

 <TouchableOpacity style={styles.container} onPress={onPress} disabled={!onPress} >
      <Image source={icons.search} resizeMode='cover' style={styles.searchBarImage}/>
      <TextInput 
        style={styles.Textinput}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#a8b5db"
        editable={editable} 
        
      />
    </TouchableOpacity>
    </View>
  )
}

export default SerachBar

const styles = StyleSheet.create({

    container : {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        padding: 16,
        backgroundColor:'#1C1C1E',
        borderRadius:999,
    },

searchBarImage :{
width: 20,
height: 20,
tintColor:'#ab8bff'
},

Textinput : {
    flex: 1,
marginLeft: 8,
color:"#FFFFFF"
}

})