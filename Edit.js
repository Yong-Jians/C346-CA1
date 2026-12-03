
import React, {useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, TextInput, Alert} from 'react-native';

import {Picker} from "@react-native-picker/picker";

import AsyncStorage from "@react-native-async-storage/async-storage";
import tasks from "./tasks";
import asyncStorage from "@react-native-async-storage/async-storage/src/AsyncStorage";


const EditTask = ({navigation,route}) => {
    const [name,setName] = useState(route.params.name);
    const [priority,setPriority] = useState(route.params.priority);
    const [newName, setNewName] = useState("");
    const [newPriority, setNewPriority] = useState("");
    const [finished, setFinished] = useState("");


    const setData = async (value) => {
        await AsyncStorage.setItem("tasks", value);
        Alert.alert("Edit successfully.")
        navigation.navigate("Home")
    }

    function Edit() {
        if (name.trim() === "") {
            return Alert.alert("Please enter task name");
        }

        if (newName.trim() === "") {
            return Alert.alert("Please enter new task name!");
        }

        if (newPriority === "") {
            return Alert.alert("Please select new priority!");
        }

        let datasource = JSON.parse(route.params.datastring);

        let originalTask;


        const updated = datasource.map(section => {
            if (section.title !== priority) return section;

            originalTask = section.data.find(task => task.name === name);

            return {
                ...section,
                data: section.data.filter(task => task.name !== name)
            };
        });



        const finalData = updated.map(section => {
            if (section.title !== newPriority) return section;

            return {
                ...section,
                data: [
                    ...section.data,
                    {
                        ...originalTask,
                        name: newName,
                        finished: finished
                    }
                ]
            };
        });

        let datastring = JSON.stringify(finalData);
        setData(datastring);

        // route.params.TasksHandler(prev => {
        //     let originalTask;
        //
        //     const updated = prev.map(section => {
        //         if (section.title !== priority) return section;
        //
        //         originalTask = section.data.find(task => task.name === name);
        //
        //         return {
        //             ...section,
        //             data: section.data.filter(task => task.name !== name)
        //         };
        //     });
        //
        //
        //     return updated.map(section => {
        //         if (section.title !== newPriority) return section;
        //
        //         return {
        //             ...section,
        //             data: [
        //                 ...section.data,
        //                 {
        //                     ...originalTask,
        //                     name: newName,
        //                     finished: finished
        //                 }
        //             ]
        //         };
        //     });
        // });


    }


    function Delete() {

        let datasource = JSON.parse(route.params.datastring);

        const updatedDataSource = datasource.map((section) => {
                if (section.title !== priority) return section


                return {
                    ...section,
                    data: [
                        ...section.data.filter(task => task.name !== name)
                    ]
                }

        })


        let datastring = JSON.stringify(updatedDataSource);
        setData(datastring);


        // route.params.TasksHandler(prev => prev.map((section) => {
        //     if (section.title !== priority) return section
        //
        //
        //     return {
        //         ...section,
        //         data: [
        //             ...section.data.filter(task => task.name !== name)
        //         ]
        //     }
        // }))

    }


    return (
        <View style={{marginTop  : 40}}>
            <Text>Input task name you want to edit:</Text>
            <TextInput value={name} placeholder={"Task to edit"} style={{borderWidth : 2}} onChangeText={(value) => setName(value)} />

            <Text>New Name for task:</Text>
            <TextInput placeholder={"New task name"} style={{borderWidth : 2}} onChangeText={(value) => setNewName(value)} />

            <Text>New Priority:</Text>
            <Picker selectedValue={newPriority} onValueChange={(value) => setNewPriority(value)}>
                <Picker.Item label="Select Priority" value="" />
                <Picker.Item label="High Priority" value="High Priority" />
                <Picker.Item label="Medium Priority" value="Medium Priority" />
                <Picker.Item label="Low Priority" value="Low Priority" />
            </Picker>

            <Text>Finished Tasks:</Text>
            <Picker selectedValue={finished} onValueChange={(value) => setFinished(value)}>
                <Picker.Item label="Select task status:" value="" />
                <Picker.Item label="Finished" value="Finished" />
                <Picker.Item label="Incomplete" value="Incomplete" />
            </Picker>

            <TouchableOpacity onPress={Edit}>
                <Text>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => {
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
                            onPress: () => Delete(),
                            style: 'destructive',
                        },
                    ],
                    {
                        cancelable: true,
                        onDismiss: () => console.log('Dialog dismissed'),
                    }
                );
            }}>
                <Text>Delete</Text>
            </TouchableOpacity>

        </View>
    )
}



export default EditTask
