import { jjWingsApi } from './api';

export type HomeworkScheduleDay =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday';

export type HomeworkSchedule = Record<HomeworkScheduleDay, boolean>;

type HomeworkScheduleResponse = {
  result: {
    studentId: string;
    schedule: HomeworkSchedule;
  };
};

type UpdateHomeworkScheduleArg = {
  studentId: string;
  schedule: HomeworkSchedule;
};

export type AdminHomeworkConfiguration = {
  autoAssignHomework: boolean;
};

type AdminHomeworkConfigurationResponse = {
  result: AdminHomeworkConfiguration;
};

const configurationApi = jjWingsApi.injectEndpoints({
  endpoints: builder => ({
    getHomeworkSchedule: builder.query<HomeworkSchedule, string>({
      query: studentId => `/admin/students/${studentId}/homework-schedule`,
      transformResponse: (response: HomeworkScheduleResponse) =>
        response.result.schedule,
      providesTags: (_result, _error, studentId) => [
        { type: 'HomeworkSchedule', id: studentId },
      ],
    }),

    updateHomeworkSchedule: builder.mutation<
      HomeworkSchedule,
      UpdateHomeworkScheduleArg
    >({
      query: ({ studentId, schedule }) => ({
        url: `/admin/students/${studentId}/homework-schedule`,
        method: 'PATCH',
        body: schedule,
      }),
      transformResponse: (response: HomeworkScheduleResponse) =>
        response.result.schedule,
      invalidatesTags: (_result, _error, { studentId }) => [
        { type: 'HomeworkSchedule', id: studentId },
      ],
    }),

    getAdminHomeworkConfiguration: builder.query<
      AdminHomeworkConfiguration,
      void
    >({
      query: () => '/admin/homework-configuration',
      transformResponse: (response: AdminHomeworkConfigurationResponse) =>
        response.result,
      providesTags: [{ type: 'AdminHomeworkConfiguration', id: 'ADMIN' }],
    }),

    updateAdminHomeworkConfiguration: builder.mutation<
      AdminHomeworkConfiguration,
      AdminHomeworkConfiguration
    >({
      query: configuration => ({
        url: '/admin/homework-configuration',
        method: 'PATCH',
        body: configuration,
      }),
      transformResponse: (response: AdminHomeworkConfigurationResponse) =>
        response.result,
      invalidatesTags: [{ type: 'AdminHomeworkConfiguration', id: 'ADMIN' }],
    }),
  }),
});

export const {
  useGetHomeworkScheduleQuery,
  useUpdateHomeworkScheduleMutation,
  useGetAdminHomeworkConfigurationQuery,
  useUpdateAdminHomeworkConfigurationMutation,
} = configurationApi;
