import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { AdminHeader } from '../component';
import {
  AdminHomeworkConfiguration,
  useGetAdminHomeworkConfigurationQuery,
  useUpdateAdminHomeworkConfigurationMutation,
} from '../store/configurationApi';

export default function AdminConfigurationScreen() {
  const {
    data: loadedConfiguration,
    isLoading,
    isError,
    refetch,
  } = useGetAdminHomeworkConfigurationQuery();
  const [updateConfiguration, { isLoading: isSaving }] =
    useUpdateAdminHomeworkConfigurationMutation();
  const [configuration, setConfiguration] =
    useState<AdminHomeworkConfiguration | null>(null);

  useEffect(() => {
    setConfiguration(loadedConfiguration ?? null);
  }, [loadedConfiguration]);

  const handleToggle = async (enabled: boolean) => {
    if (!configuration || isSaving) return;

    const previousConfiguration = configuration;
    const nextConfiguration = { autoAssignHomework: enabled };
    setConfiguration(nextConfiguration);

    try {
      await updateConfiguration(nextConfiguration).unwrap();
    } catch (error) {
      console.error('Failed to update admin homework configuration:', error);
      setConfiguration(previousConfiguration);
      Alert.alert(
        'Update failed',
        'Unable to update homework configuration. Please try again.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FB" />
      <AdminHeader header="Configuration" showBackButton />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Homework</Text>
        <Text style={styles.subtitle}>
          Configure automatic homework assignment.
        </Text>

        <View style={styles.card}>
          {isLoading ? (
            <View style={styles.stateContainer}>
              <ActivityIndicator size="small" color="#4F46E5" />
              <Text style={styles.stateText}>Loading configuration...</Text>
            </View>
          ) : isError || !configuration ? (
            <View style={styles.stateContainer}>
              <Text style={styles.errorText}>
                Unable to load the configuration.
              </Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => refetch()}
                activeOpacity={0.8}
              >
                <Text style={styles.retryText}>Try again</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.settingRow}>
              <View style={styles.settingCopy}>
                <Text style={styles.settingTitle}>Auto-assign homework</Text>
                <Text style={styles.settingDescription}>
                  Turn on to enable automatic homework assignment.
                </Text>
              </View>
              <Switch
                accessibilityLabel="Auto-assign homework"
                value={configuration.autoAssignHomework}
                onValueChange={handleToggle}
                disabled={isSaving}
                trackColor={{ false: '#CBD5E1', true: '#A5B4FC' }}
                thumbColor={
                  configuration.autoAssignHomework ? '#4F46E5' : '#F8FAFC'
                }
              />
            </View>
          )}
          {isSaving && (
            <View style={styles.savingNotice}>
              <ActivityIndicator size="small" color="#4F46E5" />
              <Text style={styles.stateText}>Updating configuration...</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8F9FB',
  },
  content: {
    paddingHorizontal: 18,
    paddingBottom: 20,
  },
  title: {
    color: '#1E293B',
    fontSize: 20,
    fontWeight: '900',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 16,
  },
  stateContainer: {
    minHeight: 150,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  stateText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '700',
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  retryText: {
    color: '#4F46E5',
    fontSize: 13,
    fontWeight: '800',
  },
  retryButton: {
    borderRadius: 8,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  settingRow: {
    minHeight: 92,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingCopy: {
    flex: 1,
    paddingVertical: 14,
  },
  settingTitle: {
    color: '#1E293B',
    fontSize: 15,
    fontWeight: '800',
  },
  settingDescription: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  savingNotice: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
});
