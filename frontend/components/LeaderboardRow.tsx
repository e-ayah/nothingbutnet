import React from 'react';
import { View, Text } from 'react-native';
import type { Row } from '../services/leaderboardApi';

type Props = {
  row: Row;
};

export default function LeaderboardRow({ row }: Props) {
  const rankLabel = row.rank === null ? '–' : String(row.rank);

  const containerClass = row.is_me
    ? 'flex-row items-center rounded-card bg-success/10 border-t border-white/[0.08] px-4 py-3 mb-2'
    : 'flex-row items-center rounded-card bg-surface border-t border-white/[0.08] px-4 py-3 mb-2';

  return (
    <View className={containerClass}>
      <Text className="w-8 text-lg font-bold text-primary">{rankLabel}</Text>

      <View className="flex-1">
        <Text className="text-base font-bold text-primary">{row.name}</Text>
        <Text className="text-xs text-accent">
          {row.made}/{row.attempts}
          {row.avg_score !== null ? ` · Form ${row.avg_score}` : ''}
        </Text>
      </View>

      <Text className="text-xl font-display text-primary">{Math.round(row.make_pct)}<Text className="font-sans">%</Text></Text>
    </View>
  );
}