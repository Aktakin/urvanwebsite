'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Video,
  CheckCircle,
  Clock,
  Upload,
  Play,
  Trash2,
  FlaskConical,
  HelpCircle,
  ClipboardList,
  X,
  FileVideo,
  AlertCircle
} from 'lucide-react';
import { useAdminStore } from '@/store/adminStore';
import { useCourseStore } from '@/store/courseStore';
import { getCourseById } from '@/data/courses';

const lessonTypeIcons: Record<string, any> = {
  video: Play,
  lab: FlaskConical,
  quiz: HelpCircle,
  assignment: ClipboardList,
};

const lessonTypeColors: Record<string, { bg: string; text: string }> = {
  video: { bg: 'bg-urvan-500/20', text: 'text-urvan-300' },
  lab: { bg: 'bg-green-500/20', text: 'text-green-400' },
  quiz: { bg: 'bg-yellow-500/20', text: 'text-yellow-400' },
  assignment: { bg: 'bg-purple-500/20', text: 'text-purple-400' },
};

export default function AdminCourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = params.moduleId as string;
  const courseId = params.courseId as string;
  const { isAdmin } = useAdminStore();
  const { uploadedVideos, uploadVideo, removeVideo, getVideoUrl } = useCourseStore();
  
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState<'url' | 'file'>('url');
  const [videoUrl, setVideoUrl] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const result = getCourseById(courseId);

  useEffect(() => {
    if (!isAdmin) {
      router.push('/admin/login');
    }
  }, [isAdmin, router]);

  if (!isAdmin) {
    return null;
  }

  if (!result) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-white mb-4">Course Not Found</h1>
          <Link href={`/admin/courses/${moduleId}`} className="text-urvan-200 hover:text-urvan-100">
            ← Back to Module
          </Link>
        </div>
      </div>
    );
  }

  const { course, module } = result;

  const handleUploadClick = (lessonId: string) => {
    setSelectedLesson(lessonId);
    setShowUploadModal(true);
    setVideoUrl('');
    setUploadProgress(0);
  };

  const handleUrlUpload = () => {
    if (!selectedLesson || !videoUrl) return;
    
    setIsUploading(true);
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        uploadVideo(courseId, selectedLesson, videoUrl);
        setIsUploading(false);
        setShowUploadModal(false);
        setSelectedLesson(null);
        setVideoUrl('');
      }
    }, 100);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedLesson) return;

    setIsUploading(true);
    // Simulate file upload - in production, this would upload to a server
    const fakeUrl = URL.createObjectURL(file);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        uploadVideo(courseId, selectedLesson, fakeUrl);
        setIsUploading(false);
        setShowUploadModal(false);
        setSelectedLesson(null);
      }
    }, 50);
  };

  const handleRemoveVideo = (lessonId: string) => {
    removeVideo(courseId, lessonId);
  };

  const uploadedCount = course.lessons.filter((lesson: any) => 
    getVideoUrl(courseId, lesson.id)
  ).length;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href={`/admin/courses/${moduleId}`}
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span>Back to {module.title}</span>
          </Link>
          
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-urvan-200 text-sm font-medium">{module.title}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  course.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                  course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {course.level}
                </span>
              </div>
              <h1 className="font-display text-3xl font-bold text-white mb-2">{course.title}</h1>
              <p className="text-gray-400 max-w-2xl">{course.description}</p>
            </div>
            
            <div className="text-right">
              <p className="text-2xl font-display font-bold text-white">{uploadedCount}/{course.lessons.length}</p>
              <p className="text-gray-400 text-sm">Videos Uploaded</p>
            </div>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-urvan-400 to-urvan-300"
              initial={{ width: 0 }}
              animate={{ width: `${(uploadedCount / course.lessons.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Lessons List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <h2 className="font-display text-xl font-bold text-white mb-4">Course Lessons</h2>
          
          {course.lessons.map((lesson: any, index: number) => {
            const Icon = lessonTypeIcons[lesson.type] || Play;
            const colors = lessonTypeColors[lesson.type] || lessonTypeColors.video;
            const hasVideo = getVideoUrl(courseId, lesson.id);

            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className={`p-4 bg-white/5 backdrop-blur-sm rounded-xl border ${
                  hasVideo ? 'border-green-500/30' : 'border-white/10'
                } hover:bg-white/10 transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1 min-w-0">
                    <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                      {hasVideo ? (
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      ) : (
                        <Icon className={`w-6 h-6 ${colors.text}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-gray-500 text-sm font-mono">#{index + 1}</span>
                        <h3 className="font-semibold text-white truncate">{lesson.title}</h3>
                        <span className={`px-2 py-0.5 rounded text-xs ${colors.bg} ${colors.text}`}>
                          {lesson.type}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span>{lesson.description}</span>
                        <span className="flex items-center space-x-1">
                          <Clock size={14} />
                          <span>{lesson.duration}</span>
                        </span>
                      </div>
                      {hasVideo && (
                        <p className="text-green-400 text-sm mt-1 truncate">
                          ✓ Video uploaded
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    {hasVideo ? (
                      <>
                        <button
                          onClick={() => handleUploadClick(lesson.id)}
                          className="px-3 py-2 bg-urvan-500/20 text-urvan-200 rounded-lg hover:bg-urvan-500/30 transition-colors text-sm"
                        >
                          Replace
                        </button>
                        <button
                          onClick={() => handleRemoveVideo(lesson.id)}
                          className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleUploadClick(lesson.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-urvan-500/30 text-urvan-200 rounded-lg hover:bg-urvan-500/50 transition-colors"
                      >
                        <Upload size={18} />
                        <span>Upload Video</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => !isUploading && setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-gray-900 rounded-2xl border border-white/10 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">Upload Video</h3>
                  <p className="text-gray-400 text-sm">
                    {course.lessons.find((l: any) => l.id === selectedLesson)?.title}
                  </p>
                </div>
                {!isUploading && (
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                {isUploading ? (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-full h-full -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          fill="none"
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="8"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${uploadProgress * 2.26} 226`}
                        />
                        <defs>
                          <linearGradient id="gradient">
                            <stop offset="0%" stopColor="#33CCFF" />
                            <stop offset="100%" stopColor="#0D33B3" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-white font-bold">
                        {uploadProgress}%
                      </span>
                    </div>
                    <p className="text-gray-400">Uploading video...</p>
                  </div>
                ) : (
                  <>
                    {/* Upload Type Tabs */}
                    <div className="flex space-x-2 mb-6">
                      <button
                        onClick={() => setUploadType('url')}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                          uploadType === 'url'
                            ? 'bg-urvan-500/30 text-urvan-200'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        Video URL
                      </button>
                      <button
                        onClick={() => setUploadType('file')}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                          uploadType === 'file'
                            ? 'bg-urvan-500/30 text-urvan-200'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        Upload File
                      </button>
                    </div>

                    {uploadType === 'url' ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Video URL
                          </label>
                          <input
                            type="url"
                            value={videoUrl}
                            onChange={(e) => setVideoUrl(e.target.value)}
                            className="input-field"
                            placeholder="https://example.com/video.mp4"
                          />
                          <p className="text-gray-500 text-sm mt-2">
                            Enter a direct link to the video file (MP4, WebM, or MOV)
                          </p>
                        </div>
                        <button
                          onClick={handleUrlUpload}
                          disabled={!videoUrl}
                          className="w-full py-3 bg-gradient-to-r from-urvan-400 to-urvan-500 hover:from-urvan-300 hover:to-urvan-400 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Upload Video
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div
                          onClick={() => fileInputRef.current?.click()}
                          className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center cursor-pointer hover:border-urvan-300/50 transition-colors"
                        >
                          <FileVideo className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                          <p className="text-white font-medium mb-1">Click to select a video</p>
                          <p className="text-gray-500 text-sm">or drag and drop</p>
                          <p className="text-gray-600 text-xs mt-2">MP4, WebM, MOV up to 2GB</p>
                        </div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="video/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </div>
                    )}

                    {/* Info */}
                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-blue-300">
                        <p className="font-medium mb-1">Tip: Use a CDN or cloud storage</p>
                        <p className="text-blue-400">
                          For production, host your videos on YouTube, Vimeo, or a cloud storage service like AWS S3 or Cloudinary for best performance.
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}




