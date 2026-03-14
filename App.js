import {View, Text, TextInput, Button,FlatList, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function App() {
  const[task,setTask]=useState('');
  const[todos,setTodos]=useState([]);

  const addTask=()=>{
    if (task.trim() ==='') return;
    setTodos([...todos,{id:Date.now().toString(),title:task}]);
    setTask('');

  }

  return(
    <View style ={styles.container}>
      <Text>
        My First Todo App
      </Text>

      <TextInput
      style={styles.input}
      placeholder='Enter a Task'
      value={task}
      onChangeText={setTask}
      />

      <Button title="Add Task" onPress={addTask} />
    
      <FlatList
       data={todos}
       keyExtractor={(item) => item.id}
       renderItem={({item}) =>(
        <View style={styles.todoItem}>
            <Text>{item.title}</Text>
            </View>
       )}
       />
    </View>

  )
}

const styles=StyleSheet.create({
  container:{
    flex:1,
    padding:20,
    marginTop:40,
  },

  heasline:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom:20,
  },

  input:{
    borderWidth:1,
    borderColor:'#aaa',
    padding:10,
    marginBottom:10,
  },

todoItem:{
  padding:10,
  borderBottomWidth:5,
  borderBottomColor:'#eee',
  },

})