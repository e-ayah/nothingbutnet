import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';

// keep in sync with tailwind.config.js (spinner color can't use className)
const PRIMARY_COLOR = '#F5F5F7';  // silver spinner on the dark secondary button
const WHITE = '#0E0F12';          // charcoal spinner on the silver primary button

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
  disabled?: boolean;
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
}: ButtonProps) {
  const isPrimary = variant === 'primary';
  const isInactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isInactive}
      className={[
        'min-h-[44px] px-5 rounded-card items-center justify-center border active:opacity-80',
        isPrimary ? 'bg-primary border-primary' : 'bg-surface border-primary',
        isInactive ? 'opacity-50' : '',
      ].join(' ')}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? WHITE : PRIMARY_COLOR} />
      ) : (
        <Text
          className={isPrimary ? 'text-background font-bold' : 'text-primary font-bold'}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}
