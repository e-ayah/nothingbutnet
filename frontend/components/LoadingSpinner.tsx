import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

type LoadingSpinnerProps = {
  message?: string;
};

export default function LoadingSpinner({ message }: LoadingSpinnerProps) {
  return (
    <View className="flex-1 items-center justify-center bg-transparent">
      <ActivityIndicator size="large" color="#E8E8EA" />
      {message ? (
        <Text className="mt-3 text-base text-primary text-center">{message}</Text>
      ) : null}
    </View>
  );
}