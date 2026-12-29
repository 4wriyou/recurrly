import { Link } from "expo-router";
import { Text } from "react-native";

//BEST PRACTICE FOR ACTIVATE Styling for safeareaview not from RN is :
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);
//!=================================
export default function Index() {
  return (
    //! OR
    // <SafeAreaView style={{ flex: 1 }}>
    //   <View className="flex-1 items-center justify-center">
    //     <Text className="text-accent">
    //       Edit src/app/index.tsx to edit this screen.
    //     </Text>
    //     <Link href="/OnBoarding" className="text-accent">
    //       Go to Insights
    //     </Link>
    //   </View>
    // </SafeAreaView>
    //!=================
    <SafeAreaView className="flex-1 items-center justify-center bg-background">
      <Text className="text-accent">
        Edit src/app/index.tsx to edit this screen.
      </Text>
      <Text className="text-5xl font-sans-extrabold">Tes ClassName</Text>
      <Text className="text-5xl font-sans">Tes ClassName</Text>
      <Text className="text-5xl font-semibold">Tes ClassName</Text>
      <Link href="/OnBoarding" className="text-accent">
        Go to OnBoarding
      </Link>
    </SafeAreaView>
  );
}
