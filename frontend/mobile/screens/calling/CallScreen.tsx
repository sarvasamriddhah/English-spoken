import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const CallScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>1:1 Call</Text>
      <Button title="Start Call" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default CallScreen;
