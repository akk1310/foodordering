import {View,Text,TextInput} from 'react-native';
import {CustomInputProps} from "@/type";
import {useState} from "react";
import cn from "clsx";

const CustomInput = ({
    placeholder='Enter text',
    value,
    onChangeText,
    label,
    secureTextEntry=false,
    keyboardType="default"
                     }: CustomInputProps) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View className="w-full">
            <Text className="label">{label}</Text>
            <TextInput
            placeholder={placeholder}
            placeholderTextColor="#888"
            value={value}
            autoCorrect={false}
            autoCapitalize="none"
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={cn('input',isFocused ? 'border-primary' : 'border-gray-300')}/>

        </View>
    )

}

export default CustomInput;