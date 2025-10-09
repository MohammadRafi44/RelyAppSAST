import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const SosScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>SOS Screen</Text>
    </View>
  )
}

export default SosScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});