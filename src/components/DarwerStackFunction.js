import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function DarwerStackFunction({ screenName, component, title }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={screenName}
        component={component}
        options={{
          headerTintColor: '#180991ff',
          title: title,
        }}
      />
    </Stack.Navigator>
  );
}
