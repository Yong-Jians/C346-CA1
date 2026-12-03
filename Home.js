
import { StatusBar } from 'expo-status-bar';
import {Button, StyleSheet, Text, View, SectionList, TouchableOpacity, Alert, Image, TextInput} from 'react-native';
import {LinearGradient} from "expo-linear-gradient";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Background from "./Background";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Fontisto from '@expo/vector-icons/Fontisto';

import {useState} from "react";
import tasks from './tasks';


const Logo =  () => {
    return (
        <View style={styles.BrandContainer}>
            <Text style={styles.HeaderText}>TargetList</Text>
            <Image source={require("./assets/CA1_Logo_for_C346.png")} style={{width : 50,height : 50}} />
        </View>
    )
}

const CardsComponent = ({tasksArray,navigation,TasksHandler}) => {
    const [search,setSearch] = useState("")

    const Results = tasksArray.map(section => ({
        ...section,
        data: section.data.filter(task =>
            task.name.toLowerCase().includes(search.toLowerCase())
        )
    }))

    const changeHandler = (value) => {
        setSearch(value)
    }



    const setData = async (value) => {
        await AsyncStorage.setItem("tasks", value)
    }

    function CheckListHandler(task_name , section_title) {

        // TasksHandler(prev => prev.map((section) => {
        //     if (section.title !== section_title) return section
        //
        //     return {
        //         ...section,
        //         data: section.data.map(task =>
        //             task.name === task_name
        //                 ? { ...task, finished: !task.finished }
        //                 : task
        //         )
        //     };
        //
        // }));


        const finalData = tasksArray.map((section)=> {
                if (section.title !== section_title) return section

                return {
                    ...section,
                    data: section.data.map(task =>
                        task.name === task_name
                            ? { ...task, finished: !task.finished }
                            : task
                    )
                };
        })


        let datastring = JSON.stringify(finalData);
        setData(datastring);

    }

    const renderItem = ({item,section}) => {
        return (
            <View style={styles.cardContainer}>
                <Text style={styles.taskName}>{item.name}</Text>
                <Button title={"Edit"} onPress={() => navigation.navigate("Edit",{
                    name : item.name,
                    priority : section.title,
                    finished : item.finished,
                    TasksHandler : TasksHandler,
                    datastring : JSON.stringify(tasksArray)
                })} />
                <TouchableOpacity onPress={() => {CheckListHandler(item.name,section.title)}}>
                        <Fontisto name={item.finished === false ?  "checkbox-passive" : "checkbox-active"} size={24} color="black" />
                </TouchableOpacity>
            </View>
        )
    }

    const renderSection = ({section : {title , bg,icon}}) => {
        return (
            <>
                <LinearGradient colors={bg}>
                    <FontAwesome6 style={{position : "absolute"}} name={icon} size={40} color="white" />
                    <Text style={styles.sectionHeader}>{title}</Text>
                </LinearGradient>
            </>
        )
    }

    return (
        <>
            <TextInput style={styles.SearchBar} placeholder={"Search for tasks:"} onChangeText={changeHandler}/>
            <SectionList sections={Results} renderItem={renderItem} renderSectionHeader={renderSection}/>
        </>

    )
}

export default  function Home({navigation}){

    const [Tasks,setTasks] = useState([])

    const LoadData = async() => {
        const existingData = await AsyncStorage.getItem("tasks");
        if (existingData !== null) {
            let parsedData = JSON.parse(existingData)
            setTasks(parsedData)
        }else {
            setTasks(tasks)
        }
    }

    LoadData()

    function DisplayOverallCompletion() {
        let completedTasks = 0;
        let incompleteTasks = 0;
        Tasks.map((sections)=> {
            sections.data.map((task)=>{
                if (task.finished === true){completedTasks += 1} else {incompleteTasks += 1;}
            })
        })

        Alert.alert(`Completed Task : ${completedTasks} , Incomplete Tasks : ${incompleteTasks}`);
    }

    async function WipeData() {
        await AsyncStorage.removeItem("tasks")
    }

    return (
        <View style={styles.container}>
            <Background/>
            <Logo/>
            <Button title={"Add Tasks"} onPress={() => {navigation.navigate("Add",{
                TasksHandler:setTasks,datastring : JSON.stringify(Tasks)
            })} }/>
            <Button title={"Check Task status:"} onPress={DisplayOverallCompletion}></Button>
            <Button title={"Wipe Data"}  onPress={() => {
                Alert.alert(
                    'Delete Task',
                    'Are you sure you want to delete this task? This action cannot be undone.',
                    [
                        {
                            text: 'Cancel',
                            onPress: () => console.log('Cancel Pressed'),
                            style: 'cancel',
                        },
                        {
                            text: 'Delete',
                            onPress: () => WipeData(),
                            style: 'destructive',
                        },
                    ],
                    {
                        cancelable: true,
                        onDismiss: () => console.log('Dialog dismissed'),
                    }
                );
            }}> </Button>


            <CardsComponent tasksArray={Tasks} navigation={navigation} TasksHandler={setTasks} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop : 40,
        gap : 2
    },
    cardContainer: {
        flex: 1,
        alignItems : "center",
        borderWidth : 2,
        borderColor: "white",
        flexDirection : "row"
    },
    sectionHeader : {
        textAlign  : "center",
        fontSize : 40,
        color : "white"
    },
    taskName : {
        fontSize : 20,
        color : "grey",
        backgroundColor : "white",
        flex: 1
    },
    BrandContainer : {
        flexDirection: "column",
        alignItems: "center"
    },
    HeaderText : {
        fontSize: 30,
        fontWeight: "800",
        color: "#1E40AF",
        letterSpacing: -1
    },
    SearchBar : {
        BorderWidth : 2,
    }
});
