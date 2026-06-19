import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import TelaTaverna from './src/screen/TelaTaverna'
import TelaPergaminho from './src/screen/telaPergaminho'

const Stack = createStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Taverna">
        <Stack.Screen
          name="Taverna"
          component={TelaTaverna}
          options={{ title: 'Diário de missões' }}
        />
        <Stack.Screen
          name="Pergaminho"
          component={TelaPergaminho}
          options={{ title: 'Nova Missão' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}