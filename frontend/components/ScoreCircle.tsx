import Svg, { Circle } from 'react-native-svg';
import { Text, View } from 'react-native';
import ChromeText from './ChromeText';
 
export default function ScoreCircle({ score, size = 140 }: { score: number | null; size?: number }) {
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r; // circumference
  const filled = score == null ? 0 : (score / 100) * c;
  const color = score == null ? '#3A3D45' : score >= 80 ? '#5FD68A' : score >= 60 ? '#E8E8EA' : '#F2B05E';      return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke="#2A2D33" strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
                strokeDasharray={`${filled} ${c}`} strokeLinecap="round" />
      </Svg>
      <ChromeText className="text-2xl font-display">{score ?? '—'}</ChromeText>
    </View>
 );
}
// swap the hex colors for the ones in docs/design/style-guide.md
