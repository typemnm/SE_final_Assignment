import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {colors, typography, spacing} from '@theme/index';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'accent' | 'outline' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  fullWidth = true,
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[styles.touchable, fullWidth && styles.fullWidth, isDisabled && styles.disabled]}>
        <LinearGradient
          colors={colors.gradient.button as unknown as string[]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradientBase}>
          {loading ? (
            <ActivityIndicator color={colors.text.inverse} />
          ) : (
            <Text style={[styles.text, styles.primaryText]}>{title}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'accent') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[styles.touchable, fullWidth && styles.fullWidth, isDisabled && styles.disabled]}>
        <LinearGradient
          colors={colors.gradient.accent as unknown as string[]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradientBase}>
          {loading ? (
            <ActivityIndicator color={colors.text.inverse} />
          ) : (
            <Text style={[styles.text, styles.accentText]}>{title}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.75}
        style={[
          styles.touchable,
          styles.outlineBase,
          fullWidth && styles.fullWidth,
          isDisabled && styles.disabled,
        ]}>
        {loading ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          <Text style={[styles.text, styles.outlineText]}>{title}</Text>
        )}
      </TouchableOpacity>
    );
  }

  // ghost — 텍스트만
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      style={[styles.touchable, fullWidth && styles.fullWidth, isDisabled && styles.disabled]}>
      {loading ? (
        <ActivityIndicator color={colors.primary} />
      ) : (
        <Text style={[styles.text, styles.ghostText]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  fullWidth: {alignSelf: 'stretch'},
  gradientBase: {
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  outlineBase: {
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    backgroundColor: 'rgba(52,211,153,0.08)',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  disabled: {opacity: 0.45},
  text: {...typography.button},
  primaryText: {color: colors.text.inverse},
  accentText: {color: '#1A1200'},
  outlineText: {color: colors.primary},
  ghostText: {color: colors.primary},
});
