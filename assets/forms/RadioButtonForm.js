import React, { useState } from "react";
import { Text, View } from "react-native";
import { Checkbox, PaperProvider, RadioButton } from "react-native-paper";
const RadioButtonForm = () => {

    const [gender, setGender] = useState('male');
    const [ms, setMS] = useState(true);
    const [employeed, setEmployeed] = useState(true);
    return (
        <PaperProvider>
            <View>
                <View style={{ backgroundColor: 'purple', marginTop: 40, padding: 10, }}>
                    <Text style={{ fontSize: 35, textAlign: 'center', color: 'white', }}> Employee Form</Text>
                </View>
                <View style={{ borderWidth: 2, margin: 5, borderRadius: 10, }}>
                    <View style={{ flexDirection: 'row' }}>
                        <RadioButton
                            status={gender == 'male' ? 'checked' : 'unchecked'}
                            onPress={() => setGender('male')}
                        />
                        <Text style={{ fontSize: 25 }}>Male</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <RadioButton
                            status={gender == 'female' ? 'checked' : 'unchecked'}
                            onPress={() => setGender('female')}

                        />
                        <Text style={{ fontSize: 25 }}>Female</Text>
                    </View>

                </View>
                <View style={{ borderWidth: 2, margin: 5, borderRadius: 10, }}>
                    <View style={{ flexDirection: 'row' }}>
                        <Checkbox
                            status={ms ? 'checked' : 'unchecked'}
                            onPress={() => { setMS(!ms) }}
                        />
                        <Text style={{ fontSize: 25 }}>Male</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <Checkbox
                            status={employeed ? 'checked' : 'unchecked'}
                            onPress={() => setEmployeed(!employeed)}
                        />
                        <Text style={{ fontSize: 25 }}>Female</Text>
                    </View>
                </View>
            </View>
        </PaperProvider>
    );
}
export default RadioButtonForm;