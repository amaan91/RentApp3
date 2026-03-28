import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';

const Tab = createBottomTabNavigator();

// ─── CONFIG ───────────────────────────────────────────────────────────────────
// Run this in terminal to find your IP: ipconfig getifaddr en0 (Mac)
const BACKEND_URL = 'http://10.0.0.44:3000'; // 👈 replace YOUR_LOCAL_IP with your machine's IP
// ─────────────────────────────────────────────────────────────────────────────

const TENANTS = [
  { id: '1', name: 'John Smith', unit: 'Apt 1A', rent: 1200, paid: false, dueDate: 'April 1' },
  { id: '2', name: 'Sarah Johnson', unit: 'Apt 2B', rent: 1500, paid: true, dueDate: 'April 1' },
];

function DashboardScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Your Tenants</Text>
      <FlatList
        data={TENANTS}
        keyExtractor={item => item.id}
        style={{ width: '100%' }}
        renderItem={({ item }) => (
          <View style={[styles.card, { borderLeftColor: item.paid ? '#1D9E75' : '#E24B4A' }]}>
            <Text style={styles.tenantName}>{item.name}</Text>
            <Text style={styles.tenantDetail}>{item.unit}  •  ${item.rent}/mo</Text>
            <Text style={[styles.badge, { color: item.paid ? '#1D9E75' : '#E24B4A' }]}>
              {item.paid ? '✓ Paid' : `Due ${item.dueDate}`}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

function AIAssistantScreen() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I am your AI rent assistant. Ask me anything about your tenants or payments!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    const tenantContext = TENANTS.map(t =>
      `${t.name} lives in ${t.unit}, pays $${t.rent}/mo, ${t.paid ? 'has paid' : 'has NOT paid'} this month (due ${t.dueDate})`
    ).join('. ');

    try {
      // ✅ Calls your backend — no API key in the app
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              role: 'user',
              content: `You are a helpful rent management assistant. Here is the landlord's tenant data: ${tenantContext}. Answer this question: ${userMessage}`
            }
          ]
        })
      });

      const data = await response.json();
      const reply = data.content?.[0]?.text || 'Sorry I could not get a response.';
      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Error connecting to AI. Please try again.' }]);
    }
    setLoading(false);
  };

  return (
    <View style={styles.screen}>
      <ScrollView style={{ width: '100%', flex: 1 }} contentContainerStyle={{ padding: 16 }}>
        {messages.map((msg, i) => (
          <View key={i} style={[styles.bubble, { alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', backgroundColor: msg.role === 'user' ? '#7F77DD' : 'rgba(255,255,255,0.1)' }]}>
            <Text style={{ color: '#fff', fontSize: 15 }}>{msg.text}</Text>
          </View>
        ))}
        {loading && <ActivityIndicator color="#7F77DD" style={{ marginTop: 8 }} />}
      </ScrollView>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.chatInput}
          value={input}
          onChangeText={setInput}
          placeholder="Ask about your tenants..."
          placeholderTextColor="#888"
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function PaymentsScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Payments</Text>
      <Text style={styles.subtitle}>Payment history will appear here</Text>
    </View>
  );
}

function ExpensesScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Expenses</Text>
      <Text style={styles.subtitle}>Log and categorize expenses here</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { backgroundColor: '#1a1a2e', borderTopColor: 'rgba(255,255,255,0.1)' },
          tabBarActiveTintColor: '#7F77DD',
          tabBarInactiveTintColor: '#666',
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#ffffff',
        }}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ tabBarLabel: 'Home' }}/>
        <Tab.Screen name="Payments" component={PaymentsScreen} />
        <Tab.Screen name="AI Assistant" component={AIAssistantScreen} />
        <Tab.Screen name="Expenses" component={ExpensesScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#1a1a2e', alignItems: 'center', padding: 24 },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 16, alignSelf: 'flex-start', marginTop: 16 },
  card: { backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 12, padding: 16, marginBottom: 12, borderLeftWidth: 4, width: '100%' },
  tenantName: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  tenantDetail: { fontSize: 14, color: '#aaa', marginBottom: 8 },
  badge: { fontSize: 13, fontWeight: 'bold' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 8, marginTop: 16 },
  subtitle: { fontSize: 16, color: '#aaa', textAlign: 'center' },
  bubble: { borderRadius: 12, padding: 12, marginBottom: 8, maxWidth: '80%' },
  inputRow: { flexDirection: 'row', width: '100%', padding: 12, gap: 8 },
  chatInput: { flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: '#fff', fontSize: 15 },
  sendButton: { backgroundColor: '#7F77DD', borderRadius: 12, paddingHorizontal: 16, justifyContent: 'center' },
});