import React from 'react';
import { ActivityIndicator } from 'react-native';
import GhostButton from './GhostButton';

// Chrome demo: same props as before, drawn as a ghost button.
// "primary" keeps a faint resting glow so the main action is still easy to find.
const SPINNER_COLOR = '#F5F5F7';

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
  const isInactive = disabled || loading;

  return (
    <GhostButton
      title={title}
      onPress={onPress}
      disabled={isInactive}
      primary={variant === 'primary'}
      accessibilityLabel={title}
    >
      {loading ? <ActivityIndicator color={SPINNER_COLOR} /> : undefined}
    </GhostButton>
  );
}
