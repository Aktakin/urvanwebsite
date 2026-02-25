export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  enrolledCourses: string[];
  completedLessons: string[];
  createdAt: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  colorClass: string;
  courses: Course[];
  totalStudents: number;
  rating: number;
}

export interface Course {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessons: Lesson[];
  thumbnail?: string;
  instructor: string;
  rating: number;
  totalStudents: number;
  prerequisites: string[];
  skills: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  duration: string;
  videoUrl?: string;
  order: number;
  type: 'video' | 'lab' | 'quiz' | 'assignment';
  isCompleted?: boolean;
  resources?: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'link' | 'code' | 'file';
  url: string;
}

export interface CourseOutline {
  week: number;
  title: string;
  topics: string[];
  project?: string;
}




