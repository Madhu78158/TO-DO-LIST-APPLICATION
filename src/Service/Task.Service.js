import Task from "../Model/Task.Model.js";

class TaskService {

    //Method which gets called to create a task when user is requesting
    static async addTask(data){
        return await Task.create(data);
    }

    //Method to update the requested fields for a specific task by taskId
    static async updateTask(taskId, userId, updateData) {
    // 1️⃣ Find task with ownership check
    const task = await Task.findOne({
      where: { id: taskId, userId }
    });

    if (!task) {
      throw new Error("Task not found or unauthorized");
    }

    // 2️⃣ Define restricted fields (never updatable)
    const restrictedFields = ["id", "userId", "createdAt", "updatedAt"];

    // 3️⃣ Dynamically get allowed fields from model schema
    const allowedFields = Object.keys(Task.rawAttributes)
      .filter(field => !restrictedFields.includes(field));

    // 4️⃣ Filter incoming data safely
    const filteredData = Object.keys(updateData)
      .filter(key => allowedFields.includes(key))
      .reduce((obj, key) => {
        obj[key] = updateData[key];
        return obj;
      }, {});

    // 5️⃣ Prevent empty updates
    if (Object.keys(filteredData).length === 0) {
      throw new Error("No valid fields to update");
    }

    // 6️⃣ Perform update
    await task.update(filteredData);

    return task;
  }

  //Method which gets called to delete
  static async deleteTask({taskId,userId}){

    const task = await Task.findOne({where : {id:taskId,userId}})

    if(!task){
      throw new Error("Task not found");
    }

    await task.destroy();  //This implements soft delete internally (because paranoid : true in Model)

    return { message : "Task deleted successfully" }; 
  }

  static async restoreTask(taskId,userId){

    const task = await Task.findOne({ 
      where : {id : taskId, userId},
      paranoid : false
    })

    if(!task){
      throw new Error("Task Not Found");
    }

    await task.restore();

    return {message : "Task Restored successfully"}
  }

}

export default TaskService;