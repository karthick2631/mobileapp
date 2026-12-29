import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppButton, AppCard, AppHeader, AppTextInput, LoadingState, StatusCard } from '../components';
import { env } from '../config/env';
import { colors, spacing } from '../theme';

export function HomeScreen() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const previewLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Welcome to AdultPulse"
        subtitle="A consistent, accessible mobile foundation."
      />
      <StatusCard isConfigured={env.isSupabaseConfigured} />
      <AppCard>
        <AppTextInput
          label="Display name"
          onChangeText={setName}
          placeholder="Enter your name"
          value={name}
        />
        <AppButton label="Preview loading" onPress={previewLoading} loading={loading} />
        {loading ? <LoadingState label="Preparing your workspace" /> : null}
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    gap: spacing.lg,
  },
});
