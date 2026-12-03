
import React, {useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, TextInput, Alert} from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Picker} from "@react-native-picker/picker";

import tasks from "./tasks";
import asyncStorage from "@react-native-async-storage/async-storage/src/AsyncStorage";



const AddTask = ({navigation,route}) => {
    const [name,setName] = useState("");
    const [priority,setPriority] = useState("");

    const setData = async (value) => {
        await AsyncStorage.setItem("tasks", value);
        Alert.alert("Task added successfully.")
        navigation.navigate("Home")
    }


    function Add() {
        if (name.trim() == "") {
            return Alert.alert("Task name empty!");
        }

        if (priority == "") {
            return Alert.alert("Please select priority!");
        }

        // route.params.TasksHandler(prev =>
        //     prev.map(section => {
        //         if (section.title !== priority) return section;
        //
        //         return {
        //             ...section,
        //             data: [
        //                 ...section.data,
        //                 { name: name, finished: false }
        //             ]
        //         };
        //     })
        // );

        const datasource = JSON.parse(route.params.datastring)
        let item = { name: name, finished: false };
        let indexnum = 1;
        if (priority == "High Priority") {
            indexnum = 0;
        }

        if (priority == "Low Priority") {
            indexnum = 2;
        }
        datasource[indexnum].data.push(item);
        let datstr = JSON.stringify(datasource);
        setData(datstr)






    }


    return (
        <View style={{marginTop  : 40}}>
            <Text>Task Name:</Text>
            <TextInput placeholder={"Add Task"} style={{borderWidth : 2}} onChangeText={(value) => setName(value)} />

            <Text>Priority:</Text>

            <Picker selectedValue={priority} onValueChange={(value) => setPriority(value)}>
                <Picker.Item label="Select Priority" value="" />
                <Picker.Item label="High Priority" value="High Priority" />
                <Picker.Item label="Medium Priority" value="Medium Priority" />
                <Picker.Item label="Low Priority" value="Low Priority" />
            </Picker>

            <TouchableOpacity onPress={Add}>
                <Text>Add</Text>
            </TouchableOpacity>

        </View>
    )
}



export default AddTask

