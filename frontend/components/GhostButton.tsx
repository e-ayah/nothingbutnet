// Chrome demo "ghost" button. Visual only: it passes onPress / disabled straight through.
// At rest: silver text, a 1px border that is always there but transparent (so nothing
// shifts). On hover (web) and on press or focus (phones and web) a thin chrome border and
// a soft silver-blue glow fade in over 250 ms. `primary` keeps a faint glow at rest.
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, withTiming } from 'react-native-reanimated';

type GhostButtonProps = {
  title?: string;
  children?: React.ReactNode;     // custom content (e.g. a spinner) instead of title
  onPress?: () => void;
  disabled?: boolean;
  primary?: boolean;
  big?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

const GLOW = Platform.select<ViewStyle>({
  web: { boxShadow: '0 0 18px rgba(159,180,214,0.45), 0 0 2px rgba(232,232,234,0.6)' } as ViewStyle,
  default: { shadowColor: '#9FB4D6', shadowOpacity: 0.7, shadowRadius: 12, shadowOffset: { width: 0, height: 0 } },
});

export default function GhostButton({
  title, children, onPress, disabled = false, primary = false, big = false, className = '', style, accessibilityLabel,
}: GhostButtonProps) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);   // look only - not app state
  const [pressed, setPressed] = useState(false);
  const [focused, setFocused] = useState(false);
  const lit = !disabled && (hovered || pressed || focused);
  const duration = reduceMotion ? 0 : 250;

  const border = useAnimatedStyle(() => ({ opacity: withTiming(lit ? 1 : 0, { duration }) }), [lit, duration]);
  const glow = useAnimatedStyle(() => ({ opacity: withTiming(lit ? 1 : primary && !disabled ? 0.35 : 0, { duration }) }), [lit, primary, disabled, duration]);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled }}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={`${big ? 'min-h-[60px]' : 'min-h-[48px]'} rounded-xl items-center justify-center px-4 py-3 ${disabled ? 'opacity-40' : ''} ${className}`}
      style={[{ borderWidth: 1, borderColor: 'transparent' }, style]}
    >
      {/* glow and chrome border are separate layers so only their opacity animates */}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.layer, GLOW, glow]} />
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.layer, styles.chromeBorder, border]} />
      {children ?? (
        <Text className={`font-bold text-center text-primary ${big ? 'text-xl' : 'text-lg'}`} style={styles.label}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  layer: { borderRadius: 12, margin: -1 },
  chromeBorder: { borderWidth: 1, borderColor: 'rgba(232,232,234,0.85)' },
  label: { letterSpacing: 0.3 },
});

