import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeDashboard from "./assets/forms/HomeDashboard";
import EmpChkList from "./assets/forms/EmpChkList";
import ImageHandling from "./assets/forms/ImageHandling";
import EmpForm from "./assets/forms/EmpForm";
import RadioButtonForm from "./assets/forms/RadioButtonForm";
import FlatListForm from "./assets/forms/FlatListForm";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#4A90E2" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeDashboard}
          options={{ title: "Dashboard" }}
        />
        <Stack.Screen name="EmpChkList" component={EmpChkList} />
        <Stack.Screen name="ImageHandling" component={ImageHandling} />
        <Stack.Screen name="EmpForm" component={EmpForm} />
        <Stack.Screen name="RadioButtonForm" component={RadioButtonForm} />
        <Stack.Screen name="FlatListForm" component={FlatListForm} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;










// Sir's Code
// import React from "react";
// import { View } from "react-native";
// import EmpChkList from './assets/forms/EmpChkList'
// import abc from './assets/forms/ImageHandling'
// import ImageHandling from "./assets/forms/ImageHandling";
// const App = () => {
//     return (
//         <ImageHandling />
//     );
// }
// export default App;

/*
git add .
git commit -m "your message"
git push
*/
/*
git config --global user.name "rmnauman"
git config --global user.email "rmnauman@gmail.com"
*/




// First --> Simple print Daroods
// import React from "react";
// import { Text,View } from "react-native";

// const App = () =>
// {
//   return(
    
//     <View style={{backgroundColor:"green"}}>
//       <Text >Hello</Text>   
//       <Text style={{fontSize:30}}>ALLAH O AKBAR- SUBHAN-ALLAH</Text>
//       <Text style={{fontSize:25}}>Say Darood e Pak</Text> 
//     </View>
//   )
// }

// export default App;

// //export {function names} --> to export multiple funtion
// //npx react-native run-android
