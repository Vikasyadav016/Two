import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView className="flex-1 bg-sky-50 p-5" contentContainerStyle={{ flexGrow: 1 }}>
      <View className="bg-white rounded-2xl p-6 shadow-md">
        <Text className="text-2xl font-bold text-emerald-700 mb-4">
          Farmer Decision Intelligence System (FDIS)
        </Text>
        <Text className="text-base text-slate-700 mb-4">
          Welcome to FDIS mobile app. Tap into crop diagnostics, weather advisory, market price insights, and voice guidance.
        </Text>
        <View className="space-y-3">
          <View className="border border-slate-200 rounded-xl p-3">
            <Text className="font-semibold">🚜 Crop Doctor</Text>
            <Text>Image disease detection + treatment tips.</Text>
          </View>
          <View className="border border-slate-200 rounded-xl p-3">
            <Text className="font-semibold">☀️ Weather Advisor</Text>
            <Text>Hyperlocal alerts for irrigation and pest risk.</Text>
          </View>
          <View className="border border-slate-200 rounded-xl p-3">
            <Text className="font-semibold">💹 Market Intelligence</Text>
            <Text>Nearby mandi price data and sell recommendations.</Text>
          </View>
        </View>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}
