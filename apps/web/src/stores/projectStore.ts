import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ContactMessage, Project, Task, TaskPriority, TaskStatus } from '@/types/project';

interface CreateProjectInput {
  name: string;
  description: string;
  category: string;
}

interface UpdateProjectInput {
  name: string;
  description: string;
  category: string;
}

interface CreateTaskInput {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

interface UpdateTaskInput extends CreateTaskInput {
  completed: boolean;
}

interface CreateMessageInput {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface ProjectState {
  projects: Project[];
  messages: ContactMessage[];
  initialized: boolean;
  initialize: () => void;
  addProject: (input: CreateProjectInput) => string;
  updateProject: (projectId: string, input: UpdateProjectInput) => void;
  deleteProject: (projectId: string) => void;
  addTask: (projectId: string, input: CreateTaskInput) => void;
  updateTask: (projectId: string, taskId: string, input: UpdateTaskInput) => void;
  deleteTask: (projectId: string, taskId: string) => void;
  toggleTaskCompletion: (projectId: string, taskId: string) => void;
  addMessage: (input: CreateMessageInput) => void;
  getProjectById: (projectId: string) => Project | undefined;
}

const now = () => new Date().toISOString();

const createSeedProjects = (): Project[] => [
  {
    id: 'project-brand-refresh',
    name: 'Brand Refresh Launch',
    description: 'Coordinate design, content, and launch tasks for a modern brand refresh rollout across the website and marketing channels.',
    category: 'Marketing',
    progress: 67,
    createdAt: now(),
    updatedAt: now(),
    tasks: [
      {
        id: 'task-brand-1',
        title: 'Finalize homepage copy',
        description: 'Review positioning and publish final homepage messaging.',
        status: 'completed',
        priority: 'high',
        dueDate: '2026-05-10',
        completed: true,
        createdAt: now(),
      },
      {
        id: 'task-brand-2',
        title: 'Approve hero visuals',
        description: 'Select final campaign visuals for web and email.',
        status: 'in-progress',
        priority: 'medium',
        dueDate: '2026-05-18',
        completed: false,
        createdAt: now(),
      },
      {
        id: 'task-brand-3',
        title: 'Schedule launch email',
        description: 'Prepare segmented send and QA tracking links.',
        status: 'planned',
        priority: 'medium',
        dueDate: '2026-05-22',
        completed: false,
        createdAt: now(),
      },
    ],
  },
  {
    id: 'project-client-portal',
    name: 'Client Portal Improvements',
    description: 'Track usability improvements and internal delivery tasks for the customer workspace experience.',
    category: 'Product',
    progress: 33,
    createdAt: now(),
    updatedAt: now(),
    tasks: [
      {
        id: 'task-portal-1',
        title: 'Map onboarding flow',
        description: 'Document the current first-run user journey and drop-off points.',
        status: 'completed',
        priority: 'high',
        dueDate: '2026-05-05',
        completed: true,
        createdAt: now(),
      },
      {
        id: 'task-portal-2',
        title: 'Prototype dashboard widgets',
        description: 'Prepare new dashboard card layout for stakeholder review.',
        status: 'in-progress',
        priority: 'high',
        dueDate: '2026-05-20',
        completed: false,
        createdAt: now(),
      },
    ],
  },
];

const calculateProgress = (tasks: Task[]): number => {
  if (tasks.length === 0) {
    return 0;
  }

  const completedCount = tasks.filter((task) => task.completed).length;
  return Math.round((completedCount / tasks.length) * 100);
};

const createId = (prefix: string): string => `${prefix}-${Math.random().toString(36).slice(2, 10)}`;

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      projects: [],
      messages: [],
      initialized: false,
      initialize: () => {
        const state = get();
        if (state.initialized || state.projects.length > 0) {
          set({ initialized: true });
          return;
        }

        set({
          projects: createSeedProjects(),
          initialized: true,
        });
      },
      addProject: (input) => {
        const projectId = createId('project');
        const project: Project = {
          id: projectId,
          name: input.name,
          description: input.description,
          category: input.category,
          progress: 0,
          createdAt: now(),
          updatedAt: now(),
          tasks: [],
        };

        set((state) => ({
          projects: [project, ...state.projects],
        }));

        return projectId;
      },
      updateProject: (projectId, input) => {
        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === projectId
              ? {
                  ...project,
                  ...input,
                  updatedAt: now(),
                }
              : project,
          ),
        }));
      },
      deleteProject: (projectId) => {
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== projectId),
        }));
      },
      addTask: (projectId, input) => {
        set((state) => ({
          projects: state.projects.map((project) => {
            if (project.id !== projectId) {
              return project;
            }

            const newTask: Task = {
              id: createId('task'),
              ...input,
              completed: input.status === 'completed',
              createdAt: now(),
            };
            const tasks = [newTask, ...project.tasks];

            return {
              ...project,
              tasks,
              progress: calculateProgress(tasks),
              updatedAt: now(),
            };
          }),
        }));
      },
      updateTask: (projectId, taskId, input) => {
        set((state) => ({
          projects: state.projects.map((project) => {
            if (project.id !== projectId) {
              return project;
            }

            const tasks = project.tasks.map((task) =>
              task.id === taskId
                ? {
                    ...task,
                    ...input,
                    completed: input.completed || input.status === 'completed',
                  }
                : task,
            );

            return {
              ...project,
              tasks,
              progress: calculateProgress(tasks),
              updatedAt: now(),
            };
          }),
        }));
      },
      deleteTask: (projectId, taskId) => {
        set((state) => ({
          projects: state.projects.map((project) => {
            if (project.id !== projectId) {
              return project;
            }

            const tasks = project.tasks.filter((task) => task.id !== taskId);
            return {
              ...project,
              tasks,
              progress: calculateProgress(tasks),
              updatedAt: now(),
            };
          }),
        }));
      },
      toggleTaskCompletion: (projectId, taskId) => {
        set((state) => ({
          projects: state.projects.map((project) => {
            if (project.id !== projectId) {
              return project;
            }

            const tasks = project.tasks.map((task) => {
              if (task.id !== taskId) {
                return task;
              }

              const completed = !task.completed;
              return {
                ...task,
                completed,
                status: completed ? 'completed' : 'in-progress',
              };
            });

            return {
              ...project,
              tasks,
              progress: calculateProgress(tasks),
              updatedAt: now(),
            };
          }),
        }));
      },
      addMessage: (input) => {
        const message: ContactMessage = {
          id: createId('message'),
          ...input,
          createdAt: now(),
        };

        set((state) => ({
          messages: [message, ...state.messages],
        }));
      },
      getProjectById: (projectId) => get().projects.find((project) => project.id === projectId),
    }),
    {
      name: 'studio-projects-store',
      partialize: (state) => ({
        projects: state.projects,
        messages: state.messages,
        initialized: state.initialized,
      }),
    },
  ),
);
