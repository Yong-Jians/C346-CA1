import { StatusBar } from 'expo-status-bar';
import {Button, StyleSheet, Text, View , SectionList , Image} from 'react-native';
import {LinearGradient} from "expo-linear-gradient";
import {useFonts} from "expo-font";
import {Alert} from "react-native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';



const Background = () => {
    return (
        <Image source={{uri : "https://img.magnific.com/premium-vector/aesthetic-retro-small-black-white-checkerboard-gingham-checkers-plaid-checkered-wallpaper-perfect-postcard-wallpaper-backdrop-background-banner-your-design_565280-1061.jpg?semt=ais_hybrid&w=740&q=80"}}
        style={{width:'100%',height:'110%',zIndex : 0,position : "absolute", opacity:0.2}}/>
    )
}

export default Background