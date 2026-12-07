import { useTheme } from "@/hooks/useTheme";
import {
  SafeAreaView,
  type SafeAreaViewProps,
} from "react-native-safe-area-context";

export type ThemedViewProps = SafeAreaViewProps & {
  isTabVisible?: boolean;
};

export function ThemedView({
  style,
  isTabVisible,
  ...otherProps
}: ThemedViewProps) {
  const { colors } = useTheme();
  const backgroundColor = colors.base
  ;

  return <SafeAreaView style={{ flex: 1, backgroundColor }}>
    </SafeAreaView>
}
