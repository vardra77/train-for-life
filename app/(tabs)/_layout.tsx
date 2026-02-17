import { useColors } from '@/constants/theme';
import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';
import React from 'react';

export default function TabLayout() {
  const theme = useColors();
  return (
    <NativeTabs tintColor={theme.tint}>
      <NativeTabs.Trigger name="index">
        <Label>Home</Label>
        <Icon sf={{ default: 'house', selected: 'house.fill' }} drawable="custom_home_drawable" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="workouts">
        <Icon sf={{ default: 'dumbbell', selected: 'dumbbell.fill' }} drawable="custom_home_drawable" />        <Label>Workouts</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <Icon sf={{ default: 'person', selected: 'person.fill' }} drawable="custom_home_drawable" />        <Label>Workouts</Label>
        <Label>Profile</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
