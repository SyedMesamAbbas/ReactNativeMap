import React, { useState } from "react";
import { Alert, Button, FlatList, Text, TextInput, View } from "react-native";

const FlatListForm = () => {
    const [name, setName] = useState();
    const [salary, setSalary] = useState();
    const [empID, setEmpID] = useState(101);
    const [employees, setEmployees] = useState([]);

    const addEmployee = () => {
        let emp = { empID: empID, name: name, salary: salary };
        employees.push(emp)
        //setEmployees([...employees,emp])
        setEmpID(empID + 1)
        console.log(employees)
    }

    const showEmp = () => {
        const data = employees.find(e => e.name == name);
        if (data)
            Alert.alert(data.name);
        else
            Alert.alert('Not Found')
    }
    return (
        <View style={{ flex: 1, }}>
            <View>
                <Text style={{ fontSize: 40, textAlign: 'center' }}> Employee Form</Text>
            </View>
            <View>
                <TextInput
                    placeholder="Enter Name"
                    onChangeText={setName}
                    value={name}
                    style={{
                        borderWidth: 2,
                        fontSize: 25, margin: 10, padding: 10,
                        borderRadius: 10,
                    }} />
            </View>
            <View>
                <TextInput
                    placeholder="Enter Salary"
                    onChangeText={setSalary}
                    value={salary}
                    style={{
                        borderWidth: 2,
                        fontSize: 25, margin: 10, padding: 10,
                        borderRadius: 10,
                    }} />
            </View>
            <View style={{
                width: '50%',
                margin: 10,
                alignSelf: 'center'
            }}>
                <Button
                    onPress={addEmployee}
                    title="ADD" />
            </View>
            <View style={{
                width: '50%',
                margin: 10,
                alignSelf: 'center'
            }}>
                <Button
                    onPress={showEmp}
                    title="Show" />
            </View>
            <FlatList
                data={employees}
                renderItem={({ item }) => <Text
                    style={{ fontSize: 40, borderWidth: 2, margin: 10, }}>{item.name} || {item.salary}</Text>
                }
            />

        </View>
    );
}
export default FlatListForm;