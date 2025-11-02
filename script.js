// 
const tasks = [];


// string number boolean undefind null array object数据类型

function addTask(){
  console.log('add task')
  const taskInput = document.getElementById('taskInput');
  const priorityInput = document.getElementById('priorityInput')
  // .trim会去掉前后空格   'abc.   .' --> 'abc..'
  const task = taskInput.value.trim();
  // 无论是input，select，textarea，他们的value都是string，'1'转化成数字用parseInt方法(整数)
  const priority =parseInt(priorityInput.value);
  console.log('task', task)
  // if后小括号表示条件，大括号表示执行代码 !表示否定false
  if(!task){
    alert('Please enter a task');
    // return表示若不满足条件则后面的代码不再执行
    return;
  }
  let importance = '';
  if(priority <= 2){
    importance = 'high'
  }else if (priority ===3){
    importance = 'medium'
  }else{
    importance = 'low'
  }
  const newTask = {
    'task': task, 
    'priority': priority,
    'importance': importance
  }
  tasks.push(newTask)
  console.log('tasks',tasks)
  // add task之后自动清空task input里面的内容
  taskInput.value = '';
  renderTasks();

}
function renderTasks(){
  const taskList = document.getElementById('taskList');
  // 清除之前的UL列表中的内容避免后续储存时出现重复
  taskList.innerHTML = '';

  for(let i = 0; i < tasks.length; i++){
    const item = tasks[i]
    const li = document.createElement('li');
    li.className = `task ${item.importance}`
    li.textContent = `${item.task} (priority ${item.priority})`
    taskList.appendChild(li)
  }
  
}