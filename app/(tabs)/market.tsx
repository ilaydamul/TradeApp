import { StyleSheet, View } from 'react-native';
import Header from '../../components/ui/Header';

export default function Market() {
  return (
    <View style={styles.container}>
      <Header 
        title="Market" 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(248, 249, 252, 1)',
  },
});