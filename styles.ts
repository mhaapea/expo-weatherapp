import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    flex: 0,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    margin: 8
  },
  text: {
    textAlign: 'center',
    alignItems: 'center',
    padding: 8,
    fontSize: 22,
  },
    row: {
    flexDirection: 'row',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: 5,
    padding: 16,
    marginBottom: 12,
  }
});

export default styles