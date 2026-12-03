/**
 * Card: Puts content in a white box with shadows
 * <Card className="optional-classes-here">
 *   <Text>This is the content that goes in the card</Text>
 * </Card>
 */

import React from 'react';
import { View } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

// Frosted glass: translucent surface, web backdrop blur, faint top highlight, no outline.
const HL_CLASS = 'border-t border-white/[0.08]';

export const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <View className={`bg-surface rounded-xl p-4 backdrop-blur-xl ${HL_CLASS} ${className || ''}`}>
      {children}
    </View>
  );
};