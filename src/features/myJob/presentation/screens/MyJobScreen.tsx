import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const MyJobScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>My JobScreen</Text>
    </View>
  );
};

export default MyJobScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});