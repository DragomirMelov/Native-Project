import React from 'react';
import { Button, Share, StyleSheet, Text, View } from 'react-native';

const Profile = () => {
    return (
        <View>
            <Text>Profile test</Text>
            <Button title='shear' onPress={() => Share.share({title: `Share TItle`,message: `https://www.youtube.com/@LinuxRenaissance`, url: "https://www.youtube.com/@LinuxRenaissance"})}/>
        </View>
    );
}

const styles = StyleSheet.create({})

export default Profile;
