import {View,Text,Button} from 'react-native';
import {router} from "expo-router";
const profile = ()=>{
    return (
        <View className="flex-1 items-center justify-center">
            <Text>Profile</Text>
            <Button title="Logout" onPress={()=>router.replace("/sign-in")}/>
        </View>
    )
}

export default profile;