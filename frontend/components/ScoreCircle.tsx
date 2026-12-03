import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Text, View } from 'react-native';
import ChromeText from './ChromeText';

// Chrome demo: a brushed-chrome bezel ring, with the score arc inlaid on top in the status color.
export default function ScoreCircle({ score, size = 140 }: { score: number | null; size?: number }) {
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r; // circumference
  const filled = score == null ? 0 : (score / 100) * c;
  const color = score == null ? '#3A3D45' : score >= 80 ? '#5FD68A' : score >= 60 ? '#E8E8EA' : '#F2B05E';      return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Defs>
          {/* diagonal silver -> steel -> white -> steel, like light across brushed metal */}
          <LinearGradient id="chrome-ring" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#F5F5F7" />
            <Stop offset="0.35" stopColor="#6B6E75" />
            <Stop offset="0.6" stopColor="#E8E8EA" />
            <Stop offset="1" stopColor="#A8A9AD" />
          </LinearGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke="url(#chrome-ring)" strokeWidth={stroke} fill="none" opacity={0.9} />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke / 2} fill="none"
                strokeDasharray={`${filled} ${c}`} strokeLinecap="round" />
      </Svg>
      <ChromeText className="text-2xl font-display">{score ?? '—'}</ChromeText>
    </View>
 );
}
// swap the hex colors for the ones in docs/design/style-guide.md
