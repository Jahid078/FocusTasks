import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task } from '@types/index';

interface Props {
  task: Task;
  onToggleCompleted: () => void;
  onDelete: () => void;
}

/**
 * Small, reusable row component that shows a single task
 * with its title, deadline, priority & completed status.
 */
const TaskItem: React.FC<Props> = ({ task, onToggleCompleted, onDelete }) => {
  const deadlineText = task.deadline
    ? new Date(task.deadline).toLocaleString()
    : 'No deadline';

  const priorityColor =
    task.priority === 'high' ? '#F97316' : task.priority === 'medium' ? '#22C55E' : '#6B7280';

  return (
    <TouchableOpacity
      style={[styles.container, task.completed && styles.completedContainer]}
      onPress={onToggleCompleted}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.title, task.completed && styles.completedText]} numberOfLines={1}>
          {task.title}
        </Text>
        <View style={[styles.priorityBadge, { borderColor: priorityColor }]}>
          <Text style={[styles.priorityText, { color: priorityColor }]}>{task.priority}</Text>
        </View>
      </View>

      {task.description ? (
        <Text style={[styles.description, task.completed && styles.completedText]} numberOfLines={2}>
          {task.description}
        </Text>
      ) : null}

      <View style={styles.footerRow}>
        <Text style={styles.metaText}>{deadlineText}</Text>
        <View style={styles.actions}>
          <Text style={[styles.statusText, task.completed && { color: '#22C55E' }]}>
            {task.completed ? 'Completed' : 'Pending'}
          </Text>
          <TouchableOpacity onPress={onDelete}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default TaskItem;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  completedContainer: {
    opacity: 0.7,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: '#F9FAFB',
    fontWeight: '600',
    fontSize: 16,
    flex: 1,
    marginRight: 8,
  },
  description: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 4,
  },
  footerRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  metaText: {
    color: '#6B7280',
    fontSize: 11,
    flex: 1,
    marginRight: 8,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusText: {
    color: '#FACC15',
    fontSize: 12,
    fontWeight: '500',
  },
  deleteText: {
    color: '#F87171',
    fontSize: 12,
    fontWeight: '500',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  priorityBadge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  priorityText: {
    fontSize: 11,
    textTransform: 'capitalize',
  },
});
