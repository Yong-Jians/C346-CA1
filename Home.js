
import { StatusBar } from 'expo-status-bar';
import {Button, StyleSheet, Text, View, SectionList, TouchableOpacity, Alert, Image, TextInput} from 'react-native';
import {LinearGradient} from "expo-linear-gradient";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Background from "./Background";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Fontisto from '@expo/vector-icons/Fontisto';

import {useEffect, useState} from "react";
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

const OverallCompletion = ({Tasks}) => {
    const [complete, setComplete] = useState("")
    const [incomplete, setIncomplete] = useState("")

    function DisplayOverallCompletion() {
        let completedTasks = 0;
        let incompleteTasks = 0;

        Tasks.map((sections)=> {
            sections.data.map((task)=>{
                if (task.finished === true) {
                    completedTasks += 1
                } else {
                    incompleteTasks += 1;
                }
            })
        })

        setComplete(completedTasks)
        setIncomplete(incompleteTasks)
    }

    useEffect(()=> {
        DisplayOverallCompletion();
    },[Tasks])

    const percentage = Math.round(
        complete / (complete + incomplete) * 100
    ) || 0

    return (
        <View style={styles.OverallCompletionContainer}>

            <Text style={styles.ProgressTitle}>
                Overall Completion
            </Text>

            <Text style={styles.ProgressPercentage}>
                {percentage === 100 ? "Everything Completed!" : `${percentage}%`}
            </Text>

            <View style={styles.ProgressBar}>
                <View style={[
                    styles.ProgressFill,
                    { width: `${percentage}%` }
                ]}/>
            </View>

            <View style={styles.StatsContainer}>

                <View style={styles.CompletedStat}>
                    <Text style={styles.StatNumber}>{complete}</Text>
                    <Text style={styles.StatLabel}>Tasks Completed</Text>
                </View>

                <View style={styles.IncompleteStat}>
                    <Text style={styles.StatNumber}>{incomplete}</Text>
                    <Text style={styles.StatLabel}>Tasks Remaining</Text>
                </View>

            </View>

        </View>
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



    async function WipeData() {
        await AsyncStorage.removeItem("tasks")
    }

    useEffect(() => {
        LoadData()
    },[Tasks])

    return (
        <View style={styles.container}>
            <Logo/>
            <Button title={"Add Tasks"} onPress={() => {navigation.navigate("Add",{
                TasksHandler:setTasks,datastring : JSON.stringify(Tasks)
            })} }/>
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
            <OverallCompletion Tasks={Tasks}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop : 30,
        gap : 20,
    },
    cardContainer: {
        flex: 1,
        alignItems : "center",
        borderWidth : 2,
        borderColor: "grey",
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
        borderWidth : 2,
        borderRadius : 10,
        backgroundColor: "white",
    },
    OverallCompletionContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 18,
        marginVertical: 12,
        gap: 12,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },

    ProgressTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#333333",
    },

    ProgressPercentage: {
        fontSize: 28,
        fontWeight: "800",
        color: "#22A06B",
    },

    ProgressBar: {
        height: 11,
        width: "100%",
        backgroundColor: "#E8EDEB",
        borderRadius: 20,
        overflow: "hidden",
    },

    ProgressFill: {
        height: "100%",
        backgroundColor: "#22A06B",
        borderRadius: 20,
    },

    StatsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 2,
    },

    StatLabel: {
        fontSize: 13,
        color: "#777777",
    },
});
