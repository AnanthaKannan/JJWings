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

const studentConfigurationApi = jjWingsApi.injectEndpoints({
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
  }),
});

export const {
  useGetHomeworkScheduleQuery,
  useUpdateHomeworkScheduleMutation,
} = studentConfigurationApi;
