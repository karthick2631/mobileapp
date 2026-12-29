import { StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { AppCard } from './AppCard';

type StatusCardProps = {
  isConfigured: boolean;
};

export function StatusCard({ isConfigured }: StatusCardProps) {
  return (
    <AppCard style={isConfigured ? styles.ready : styles.pending}>
      <Text accessibilityRole="header" style={styles.title}>Supabase</Text>
      <Text style={styles.message}>
        {isConfigured
          ? 'Environment configuration detected.'
          : 'Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.'}
      </Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  ready: {
    backgroundColor: colors.successSoft,
    borderColor: colors.success,
  },
  pending: {
    backgroundColor: colors.warningSoft,
    borderColor: colors.warning,
  },
  title: {
    ...typography.title,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  message: {
    ...typography.body,
    color: colors.text,
  },
});
