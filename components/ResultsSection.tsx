'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, MapPin, Plane, Calendar, Filter } from 'lucide-react';
import { TravelPlan, Task } from '../types';
import { formatTimeHint } from '@/lib/utils';

interface ResultsSectionProps {
  plan: TravelPlan;
  focusMode: boolean;
  onFocusModeToggle: () => void;
}

export default function ResultsSection({ plan, focusMode, onFocusModeToggle }: ResultsSectionProps) {
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  const toggleTask = (taskId: string) => {
    setCompletedTasks((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'text-red-400 border-red-400/30 bg-red-400/5';
      case 'Medium':
        return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/5';
      case 'Low':
        return 'text-green-400 border-green-400/30 bg-green-400/5';
      default:
        return 'text-gray-400 border-gray-400/30 bg-gray-400/5';
    }
  };

  const TaskItem = ({ task }: { task: Task }) => {
    const isCompleted = completedTasks.has(task.id);

    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        whileHover={{ x: 4 }}
        className={`group flex items-start gap-4 p-4 rounded-xl border transition-all duration-200 ${
          isCompleted
            ? 'bg-white/5 border-white/5 opacity-50'
            : 'glass border-white/10 hover:border-white/20'
        }`}
      >
        <button
          onClick={() => toggleTask(task.id)}
          className="mt-1 focus:outline-none focus-ring rounded-full"
        >
          {isCompleted ? (
            <CheckCircle2 className="w-6 h-6 text-premium-accent" />
          ) : (
            <Circle className="w-6 h-6 text-gray-500 group-hover:text-premium-accent transition-colors" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-base mb-2 ${isCompleted ? 'line-through text-gray-500' : 'text-white'}`}>
            {task.cleaned}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs px-3 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>
              {task.priority}
            </span>

            {task.timeHint && (
              <span className="text-xs px-3 py-1 rounded-full border border-blue-400/30 bg-blue-400/5 text-blue-400 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatTimeHint(task.timeHint)}
              </span>
            )}

            {task.inferred && (
              <span className="text-xs px-3 py-1 rounded-full border border-purple-400/30 bg-purple-400/5 text-purple-400">
                Auto-classified
              </span>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  const PhaseSection = ({ title, tasks, icon }: { title: string; tasks: Task[]; icon: React.ReactNode }) => {
    if (tasks.length === 0) return null;

    const completed = tasks.filter((t) => completedTasks.has(t.id)).length;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-premium-accent/10 flex items-center justify-center">
              {icon}
            </div>
            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-sm text-gray-500">
                {completed} of {tasks.length} completed
              </p>
            </div>
          </div>

          <div className="h-2 w-32 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(completed / tasks.length) * 100}%` }}
              className="h-full bg-gradient-to-r from-premium-accent to-blue-400"
            />
          </div>
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="container-premium">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Destination Header */}
        <div className="glass rounded-3xl p-8 md:p-12 mb-12">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-premium-accent" />
                <span className="text-sm text-gray-400 uppercase tracking-wider">Destination</span>
              </div>
              <h2 className="text-4xl font-bold mb-2">{plan.destinationContext.destination}</h2>
              <div className="flex items-center gap-4 text-sm">
                <span className="px-3 py-1 rounded-full bg-premium-accent/10 text-premium-accent">
                  {plan.destinationContext.tripType}
                </span>
                <span className="text-gray-500">
                  Confidence: {plan.destinationContext.confidence}
                </span>
              </div>
            </div>

            <motion.button
              onClick={onFocusModeToggle}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-200 ${
                focusMode
                  ? 'bg-premium-accent text-white'
                  : 'glass border border-white/10 hover:border-premium-accent'
              }`}
            >
              <Filter className="w-4 h-4" />
              Focus Mode
            </motion.button>
          </div>

          {plan.contextualNotes && plan.contextualNotes.length > 0 && (
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-sm text-gray-400 mb-2">Contextual Notes:</p>
              <ul className="space-y-1">
                {plan.contextualNotes.map((note: string, idx: number) => (
                  <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-premium-accent">•</span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Tasks by Phase */}
        <div className="space-y-12">
          {!focusMode && (
            <>
              <PhaseSection
                title="Before Departure"
                tasks={plan.phases.beforeDeparture}
                icon={<Calendar className="w-5 h-5 text-premium-accent" />}
              />

              <PhaseSection
                title="Transit & Arrival"
                tasks={plan.phases.transit}
                icon={<Plane className="w-5 h-5 text-premium-accent" />}
              />

              <PhaseSection
                title="During Stay"
                tasks={plan.phases.duringStay}
                icon={<MapPin className="w-5 h-5 text-premium-accent" />}
              />

              {plan.phases.optional.length > 0 && (
                <PhaseSection
                  title="Optional & Flexible"
                  tasks={plan.phases.optional}
                  icon={<Circle className="w-5 h-5 text-premium-accent" />}
                />
              )}
            </>
          )}

          {focusMode && plan.focusTasks && plan.focusTasks.length > 0 && (
            <PhaseSection
              title="Focus: High Priority Tasks"
              tasks={plan.focusTasks}
              icon={<Filter className="w-5 h-5 text-premium-accent" />}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
