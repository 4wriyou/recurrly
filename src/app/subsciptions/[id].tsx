import { Link, useLocalSearchParams } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <SafeAreaView>
      <Text>Subscription Details</Text>
      <Link href="/(tabs)/subscriptions">Back to Subscriptions</Link>
    </SafeAreaView>
  );
};

export default SubscriptionDetails;
