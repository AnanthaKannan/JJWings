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
import { useRoute } from '@react-navigation/native';

import { AdminHeader } from '../component';
import useDebounce from '../hooks/useDebounce';
import {
  HomeworkSchedule,
  HomeworkScheduleDay,
  useGetHomeworkScheduleQuery,
  useUpdateHomeworkScheduleMutation,
} from '../store/studentConfigurationApi';

const DAYS: Array<{ key: HomeworkScheduleDay; label: string }> = [
  { key: 'sunday', label: 'Sunday' },
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
];

const HOMEWORK_SCHEDULE_DEBOUNCE_MS = 500;

const isSameSchedule = (
  first: HomeworkSchedule,
  second: HomeworkSchedule,
) => DAYS.every(day => first[day.key] === second[day.key]);

export default function StudentConfigurationScreen() {
  const route = useRoute<any>();
  const { studentId, studentName } = route.params ?? {};
  const {
    data: loadedSchedule,
    isLoading,
    isError,
    refetch,
  } = useGetHomeworkScheduleQuery(studentId ?? '', { skip: !studentId });
  const [updateHomeworkSchedule, { isLoading: isSaving }] =
    useUpdateHomeworkScheduleMutation();
  const [schedule, setSchedule] = useState<HomeworkSchedule | null>(null);
  const debouncedSchedule = useDebounce(schedule, HOMEWORK_SCHEDULE_DEBOUNCE_MS);
  const isDebouncing = Boolean(
    loadedSchedule &&
      schedule &&
      schedule !== debouncedSchedule &&
      !isSameSchedule(schedule, loadedSchedule),
  );

  useEffect(() => {
    setSchedule(loadedSchedule ? { ...loadedSchedule } : null);
  }, [loadedSchedule]);

  useEffect(() => {
    if (
      !studentId ||
      !schedule ||
      !loadedSchedule ||
      schedule !== debouncedSchedule ||
      isSameSchedule(schedule, loadedSchedule)
    ) {
      return;
    }

    let isActive = true;
    updateHomeworkSchedule({ studentId, schedule })
      .unwrap()
      .catch(error => {
        console.error('Failed to update homework schedule:', error);
        if (!isActive) return;

        setSchedule({ ...loadedSchedule });
        Alert.alert(
          'Update failed',
          'Unable to update the homework schedule. Please try again.',
        );
      });

    return () => {
      isActive = false;
    };
  }, [
    debouncedSchedule,
    loadedSchedule,
    schedule,
    studentId,
    updateHomeworkSchedule,
  ]);

  const toggleDay = (day: HomeworkScheduleDay, enabled: boolean) => {
    setSchedule(current =>
      current ? { ...current, [day]: enabled } : current,
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FB" />
      <AdminHeader header="Student Configuration" showBackButton />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.heading}>
          <View style={styles.headingText}>
            <Text style={styles.title}>Homework schedule</Text>
            <Text style={styles.subtitle}>
              {studentName
                ? `Choose the homework days for ${studentName}. Changes save automatically.`
                : 'Choose the homework days for this student. Changes save automatically.'}
            </Text>
          </View>
        </View>

        <View style={styles.scheduleCard}>
          {isLoading ? (
            <View style={styles.stateContainer}>
              <ActivityIndicator size="small" color="#4F46E5" />
              <Text style={styles.stateText}>Loading schedule...</Text>
            </View>
          ) : !studentId ? (
            <View style={styles.stateContainer}>
              <Text style={styles.errorText}>Student information is missing.</Text>
            </View>
          ) : isError || !schedule ? (
            <View style={styles.stateContainer}>
              <Text style={styles.errorText}>Unable to load the schedule.</Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => refetch()}
                activeOpacity={0.8}
              >
                <Text style={styles.retryText}>Try again</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {DAYS.map((day, index) => (
                <View
                  key={day.key}
                  style={[
                    styles.dayRow,
                    index === DAYS.length - 1 && styles.lastDayRow,
                  ]}
                >
                  <View style={styles.dayTextWrap}>
                    <Text style={styles.dayName}>{day.label}</Text>
                    <Text style={styles.dayStatus}>
                      {schedule[day.key] ? 'Homework enabled' : 'No homework'}
                    </Text>
                  </View>
                  <Switch
                    accessibilityLabel={`${day.label} homework`}
                    value={schedule[day.key]}
                    onValueChange={enabled => toggleDay(day.key, enabled)}
                    disabled={isSaving}
                    trackColor={{ false: '#CBD5E1', true: '#A5B4FC' }}
                    thumbColor={schedule[day.key] ? '#4F46E5' : '#F8FAFC'}
                  />
                </View>
              ))}
              {(isSaving || isDebouncing) && (
                <View style={styles.savingNotice}>
                  {isSaving && (
                    <ActivityIndicator size="small" color="#4F46E5" />
                  )}
                  <Text style={styles.savingText}>
                    {isSaving ? 'Saving changes...' : 'Waiting to save...'}
                  </Text>
                </View>
              )}
            </>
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
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  headingText: {
    flex: 1,
  },
  title: {
    color: '#1E293B',
    fontSize: 18,
    fontWeight: '900',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 3,
  },
  scheduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 16,
  },
  stateContainer: {
    minHeight: 180,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  stateText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '700',
  },
  savingNotice: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  savingText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  retryButton: {
    borderRadius: 8,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  retryText: {
    color: '#4F46E5',
    fontSize: 13,
    fontWeight: '800',
  },
  dayRow: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  lastDayRow: {
    borderBottomWidth: 0,
  },
  dayTextWrap: {
    flex: 1,
    paddingVertical: 10,
  },
  dayName: {
    color: '#1E293B',
    fontSize: 15,
    fontWeight: '800',
  },
  dayStatus: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },
});
