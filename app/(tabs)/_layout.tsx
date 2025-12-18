import {StyleSheet, ImageBackground, Image ,Text, View} from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'
const _layout = () => {

const TabIcon = ({focused , icon, title} : any) =>  {

  if(focused){

    return(
  
  <ImageBackground source={images.highlight} style={styles.ImageBackgroungStyle}> 
    
  <Image source={icon} tintColor="#151312" style={styles.imageStyle} />
  
  <Text style={styles.text}>{title}</Text>
    </ImageBackground>
    )
  }

  return(
    <View style={{justifyContent:'center',alignItems:'center', width:'100%', height:'100%',marginTop:16, borderRadius:999}}>
      <Image source={icon} tintColor="#A8B5DB" style={{width: 20 , height:20}}/>
    </View>
  )
}


  return( <Tabs screenOptions={{tabBarShowLabel:false, tabBarItemStyle :{
    width:'100%',
    height:'100%',
    justifyContent:'center',
    alignItems:'center'
  },
  tabBarStyle:{
    backgroundColor: '#0f0D23',
    borderRadius: 50,
    marginHorizontal: 20,
    marginBottom: 36,
    height: 52,
    position: 'absolute',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#0f0D23'
  }
  
  }} >


    <Tabs.Screen name='index' options={{title : "Home" , headerShown : false, tabBarIcon:({focused})=>(

<TabIcon focused={focused} icon={icons.home} title="Home"/>

)}}/>



    <Tabs.Screen name='search' options={{title : 'Search', headerShown : false , tabBarIcon :({focused}) => (
<TabIcon focused={focused} icon={icons.search} title="Search"/>
    )}}/>



<Tabs.Screen name='saved' options={{title:'Saved',headerShown : false, tabBarIcon:({focused}) => (
<TabIcon focused={focused} icon={icons.save} title="Saved"/>
)}}/>


    <Tabs.Screen name='profile' options={{title : 'Profile',headerShown:false, tabBarIcon:({focused}) => (
<TabIcon focused={focused} icon={icons.person} title="Profile"/>
    )}}/>


  </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({

  imageStyle : {
 width: 20,
 height: 20
  },

  ImageBackgroungStyle :{
  flex: 1,                
    flexDirection: 'row',    
    width: '100%',          
    minWidth: 112,         
    minHeight: 62,          
    marginTop: 16,          
    justifyContent: 'center',
    alignItems: 'center',    
    borderRadius: 999,      
    overflow: 'hidden'
  },

  text : {
    color:'#6B7280',
    fontSize : 16,
    fontWeight: '600',
    marginLeft : 8
  },
  
})