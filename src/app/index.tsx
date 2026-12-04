import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <View className="flex-1 flex-row justify-center">
      <SafeAreaView className="flex-1 max-w-5xl items-center px-4 pb-3 gap-3">
        <View className="flex-1 items-center justify-center px-4 gap-4">
          <Text className="text-2xl font-extralight text-center text-amber-600">
            Welcome to Expo
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
