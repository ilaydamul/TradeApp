import { StyleSheet, View } from 'react-native';
import Header from '../../components/ui/Header';

export default function Favorites() {
  return (
    <View style={styles.container}>
      <Header 
        title="Favorites" 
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