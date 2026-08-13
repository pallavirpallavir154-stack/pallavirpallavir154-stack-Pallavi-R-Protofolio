import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle, ExternalLink, Clock } from 'lucide-react';
import { CourseItem } from '../../types';

interface CoursesSectionProps {
  courses: CourseItem[];
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ courses }) => {
  const publishedCourses = courses.filter((c) => c.status === 'published');

  return (
    <section id="courses" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Continuous Learning</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Completed Technical Courses
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Structured online coursework in Computer Vision, Deep Learning, and Web Systems.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedCourses.map((course) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group p-6 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 transition-all shadow-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                    {course.provider}
                  </span>
                  {course.duration && (
                    <span className="flex items-center gap-1 text-slate-400 text-xs font-mono">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {course.duration}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {course.name}
                </h3>
              </div>

              {course.description && (
                <p className="text-slate-300 text-sm leading-relaxed">{course.description}</p>
              )}

              {/* Skills Learned */}
              {course.skillsLearned && course.skillsLearned.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {course.skillsLearned.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {course.credentialUrl && (
                <div className="pt-3 border-t border-slate-800 flex justify-end">
                  <a
                    href={course.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:underline"
                  >
                    <span>View Course Verification</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
