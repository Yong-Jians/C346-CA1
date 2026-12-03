import { NavigationContainer} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import Home from "./Home";
import AddTask from "./Add";
import EditTask from "./Edit";
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';



const Stack = createNativeStackNavigator();



const Navigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Add" component={AddTask} />
                <Stack.Screen name="Edit" component={EditTask} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}


export default Navigation