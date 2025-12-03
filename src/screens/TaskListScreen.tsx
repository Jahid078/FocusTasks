import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTasks } from '@context/TaskContext';
import { useAuth } from '@context/AuthContext';
import TaskItem from '@components/TaskItem';
import { Priority, Task } from '@types/index';

/**
 * Main screen that shows:
 * - Add Task form
 * - Filters (All / Pending / Completed)
 * - Sorted tasks list
 */
const TaskListScreen: React.FC = () => {
  const { tasks, loading, addTask, toggleTaskCompleted, deleteTask } = useTasks();
  const { logout, user } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const handleAddTask = async () => {
    await addTask(title, description, deadline, priority);
    setTitle('');
    setDescription('');
    setDeadline('');
    setPriority('medium');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem
      task={item}
      onToggleCompleted={() => toggleTaskCompleted(item.id)}
      onDelete={() => deleteTask(item.id)}
    />
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi, {user?.email ?? 'there'} 👋</Text>
          <Text style={styles.subtitle}>Here is your smart to-do list</Text>
        </View>
        <TouchableOpacity style={styles.logoutChip} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Add new task</Text>

        <TextInput
          style={styles.input}
          placeholder="Title (required)"
          placeholderTextColor="#6B7280"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.multilineInput]}
          placeholder="Description (optional)"
          placeholderTextColor="#6B7280"
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <TextInput
          style={styles.input}
          placeholder="Deadline (e.g. 2025-12-31T18:30)"
          placeholderTextColor="#6B7280"
          value={deadline}
          onChangeText={setDeadline}
        />

        <View style={styles.priorityRow}>
          <Text style={styles.priorityLabel}>Priority:</Text>
          {(['low', 'medium', 'high'] as Priority[]).map(p => (
            <TouchableOpacity
              key={p}
              style={[
                styles.priorityChip,
                priority === p && styles.priorityChipActive,
              ]}
              onPress={() => setPriority(p)}
            >
              <Text
                style={[
                  styles.priorityChipText,
                  priority === p && styles.priorityChipTextActive,
                ]}
              >
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>Add task</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {(['all', 'pending', 'completed'] as const).map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
            onPress={() => setFilter(f)}
          >
            <Text
              style={[styles.filterChipText, filter === f && styles.filterChipTextActive]}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>
        Tasks ({filteredTasks.length})
        {loading ? ' · Loading...' : ''}
      </Text>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        style={styles.list}
        contentContainerStyle={{ paddingBottom: 32 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet. Add one above ✏️</Text>
        }
      />
    </KeyboardAvoidingView>
  );
};

export default TaskListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  greeting: {
    color: '#F9FAFB',
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 2,
  },
  logoutChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  logoutText: {
    color: '#F97316',
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 12,
  },
  cardTitle: {
    color: '#E5E7EB',
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#020617',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#111827',
    fontSize: 13,
    marginTop: 8,
  },
  multilineInput: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  priorityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  priorityLabel: {
    color: '#9CA3AF',
    fontSize: 13,
    marginRight: 4,
  },
  priorityChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  priorityChipActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  priorityChipText: {
    color: '#9CA3AF',
    fontSize: 12,
    textTransform: 'capitalize',
  },
  priorityChipTextActive: {
    color: '#F9FAFB',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#22C55E',
    marginTop: 14,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 10,
  },
  addButtonText: {
    color: '#022C22',
    fontWeight: '700',
    fontSize: 14,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
    marginBottom: 8,
  },
  filterChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  filterChipActive: {
    backgroundColor: '#0EA5E9',
    borderColor: '#0EA5E9',
  },
  filterChipText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  filterChipTextActive: {
    color: '#F9FAFB',
    fontWeight: '600',
  },
  sectionTitle: {
    color: '#E5E7EB',
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 4,
  },
  list: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 40,
    fontSize: 13,
  },
});
