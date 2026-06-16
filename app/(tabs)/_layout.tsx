import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={28}
              name={focused ? 'person-circle' : 'person-circle-outline'}
              color={focused ? '#4F6B4D' : '#A6B39F'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="project"
        options={{
          title: 'Projects',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={28}
              name={focused ? 'folder' : 'folder-outline'}
              color={focused ? '#4F6B4D' : '#A6B39F'}
            />
          ),
        }}
      />
    </Tabs>
  );
}