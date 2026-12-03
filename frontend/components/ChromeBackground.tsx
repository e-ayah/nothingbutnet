// Chrome demo: deep charcoal with 3 large, soft chrome glows behind every screen.
// Visual only. Glows drift slowly on web; on phones they stay still (smooth and cheap),
// and they never move when the device asks for reduced motion.
import { useEffect } from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

type Glow = {
  id: string;
  color: string;
  opacity: number;
  size: number;          // diameter as a share of the larger screen side
  x: number;             // center, as a share of width / height
  y: number;
  dx: number;            // drift distance in px
  dy: number;
  ms: number;            // one drift leg
};

const GLOWS: Glow[] = [
  { id: 'glow-silver', color: '#E8E8EA', opacity: 0.16, size: 0.95, x: 0.05, y: 0.08, dx: 70, dy: 50, ms: 18000 },
  { id: 'glow-blue', color: '#9FB4D6', opacity: 0.14, size: 0.85, x: 0.98, y: 0.5, dx: -60, dy: 70, ms: 22000 },
  { id: 'glow-steel', color: '#A8A9AD', opacity: 0.12, size: 0.8, x: 0.2, y: 1.0, dx: 50, dy: -60, ms: 24000 },
];

function GlowBlob({ glow, drift, width, height }: { glow: Glow; drift: boolean; width: number; height: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    if (drift) {
      t.value = withRepeat(withTiming(1, { duration: glow.ms, easing: Easing.inOut(Easing.sin) }), -1, true);
    }
  }, [drift, glow.ms, t]);
  const moving = useAnimatedStyle(() => ({
    transform: [{ translateX: t.value * glow.dx }, { translateY: t.value * glow.dy }],
  }));
  const size = Math.max(width, height) * glow.size;
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: 'absolute', width: size, height: size, left: glow.x * width - size / 2, top: glow.y * height - size / 2 }, moving]}
    >
      {/* a radial gradient that fades to transparent is the "blur" - no costly blur filter */}
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={glow.id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={glow.color} stopOpacity={glow.opacity} />
            <Stop offset="0.55" stopColor={glow.color} stopOpacity={glow.opacity * 0.35} />
            <Stop offset="1" stopColor={glow.color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${glow.id})`} />
      </Svg>
    </Animated.View>
  );
}

export default function ChromeBackground() {
  const reduceMotion = useReducedMotion();
  const drift = Platform.OS === 'web' && !reduceMotion;
  const { width, height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#0E0F12', overflow: 'hidden' }]}>
      {GLOWS.map((glow) => (
        <GlowBlob key={glow.id} glow={glow} drift={drift} width={width} height={height} />
      ))}
    </View>
  );
}
