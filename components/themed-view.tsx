import { View, type ViewProps, useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const backgroundColor = colorScheme === 'dark' ? Colors.dark.background : Colors.light.background;

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
