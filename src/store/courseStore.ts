import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface VideoData {
  courseId: string;
  lessonId: string;
  videoUrl: string;
  uploadedAt: string;
}

interface CourseStore {
  uploadedVideos: Record<string, VideoData>;
  uploadVideo: (courseId: string, lessonId: string, videoUrl: string) => void;
  removeVideo: (courseId: string, lessonId: string) => void;
  getVideoUrl: (courseId: string, lessonId: string) => string | undefined;
}

export const useCourseStore = create<CourseStore>()(
  persist(
    (set, get) => ({
      uploadedVideos: {},

      uploadVideo: (courseId: string, lessonId: string, videoUrl: string) => {
        const key = `${courseId}-${lessonId}`;
        set((state) => ({
          uploadedVideos: {
            ...state.uploadedVideos,
            [key]: {
              courseId,
              lessonId,
              videoUrl,
              uploadedAt: new Date().toISOString(),
            },
          },
        }));
      },

      removeVideo: (courseId: string, lessonId: string) => {
        const key = `${courseId}-${lessonId}`;
        set((state) => {
          const { [key]: _, ...rest } = state.uploadedVideos;
          return { uploadedVideos: rest };
        });
      },

      getVideoUrl: (courseId: string, lessonId: string) => {
        const key = `${courseId}-${lessonId}`;
        return get().uploadedVideos[key]?.videoUrl;
      },
    }),
    {
      name: 'urvan-course-videos',
    }
  )
);




