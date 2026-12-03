// Chrome demo: silver -> white -> steel gradient text for big headings and the score.
// Web: CSS background-clip:text. Phones: MaskedView + LinearGradient (same look).
// Visual only - it renders its children exactly like a Text would.
import React from 'react';
import { Platform, Text, type StyleProp, type TextStyle } from 'react-native';
import RNMaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';

// masked-view's types predate React 19's class-component types; the component itself is fine.
const MaskedView = RNMaskedView as unknown as React.ComponentType<{ maskElement: React.ReactElement; children: React.ReactNode }>;

const CHROME = ['#D9DADE', '#FFFFFF', '#A8A9AD'] as const;   // silver -> white -> steel

type ChromeTextProps = {
  children: React.ReactNode;
  className?: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  accessibilityRole?: 'header' | 'text';
};

export default function ChromeText({ children, className = '', style, numberOfLines, accessibilityRole }: ChromeTextProps) {
  if (Platform.OS === 'web') {
    const webChrome = {
      backgroundImage: `linear-gradient(180deg, ${CHROME[0]} 0%, ${CHROME[1]} 45%, ${CHROME[2]} 100%)`,
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
    } as unknown as TextStyle;
    return (
      <Text className={className} style={[style, webChrome]} numberOfLines={numberOfLines} accessibilityRole={accessibilityRole}>
        {children}
      </Text>
    );
  }
  // Native: the text is the mask; the gradient shows through it. The invisible copy sizes the gradient.
  return (
    <MaskedView
      maskElement={<Text className={className} style={style} numberOfLines={numberOfLines}>{children}</Text>}
    >
      <LinearGradient colors={CHROME} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
        <Text className={className} style={[style, { opacity: 0 }]} numberOfLines={numberOfLines} accessibilityRole={accessibilityRole}>
          {children}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
}
