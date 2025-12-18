import { Stack } from "expo-router";
import './globals.css'
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return(
<>
<StatusBar backgroundColor={'white'} />
  <Stack screenOptions={{headerShown:false}}>

<Stack.Screen name="(tabs)" options={{headerShown : false}}/>
<Stack.Screen name="/index" options={{ headerShown: false , title:"HOME"}}/>
<Stack.Screen name="/profile" options={{ headerShown: false ,title:"Profile"}}/>
<Stack.Screen name="/saved" options={{ headerShown : false,title:"saved"}}/>

  </Stack>

  </>
  )
}
