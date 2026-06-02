import { Text, View, Pressable, ScrollView, StyleSheet } from 'react-native'

const features = [
  'Browse Quebec grocery rebates',
  'Create shared shopping lists',
  'Sign in with Google, Facebook, Apple, or Microsoft'
]

export default function App() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Quebec Grocery Rebates</Text>
      <Text style={styles.subtitle}>Save on groceries and share your lists with friends.</Text>

      <View style={styles.card}>
        {features.map((feature) => (
          <Text key={feature} style={styles.featureItem}>• {feature}</Text>
        ))}
      </View>

      <Pressable style={styles.button} onPress={() => console.log('Sign in placeholder')}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  content: {
    padding: 24
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 16,
    color: '#0f172a'
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 24,
    color: '#475569'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6
  },
  featureItem: {
    fontSize: 16,
    marginBottom: 10,
    color: '#334155'
  },
  button: {
    backgroundColor: '#0284c7',
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center'
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700'
  }
})
