import { useColors } from '@/constants/theme';
import { NativeTabs } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {
  const theme = useColors();
  return (
    <NativeTabs tintColor={theme.tint}>
      <NativeTabs.Trigger name="workouts">
        <NativeTabs.Trigger.Icon sf={{ default: 'dumbbell', selected: 'dumbbell.fill' }} drawable="custom_home_drawable" />  
        <NativeTabs.Trigger.Label>Workouts</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
       <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} drawable="custom_home_drawable" />
         <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
