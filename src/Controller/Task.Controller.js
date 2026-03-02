import TaskService from "../Service/Task.Service.js";

class taskController {

    static async createTask(req,res)
    {
        try{
            const {userId,title,description,dueDate,priority,reminder} = req.body;

            if(!userId || !title || !dueDate){
                return res.status(400).json({error : "userId , title and dueDate fields are required"})
            }

            const task = await TaskService.addTask({
                userId,
                title,
                description,
                dueDate,
                priority,
                reminder
            })

            return res.status(201).json(task);
        }
        catch(err){
            return res.status(500).json({error : err.message})
        }
    }

    static async updateTask(req,res)
    {
        try{
            const taskId = req.params.id;
            const {userId,updateData} = req.body;

            if(!taskId || !userId || !updateData || Object.keys(updateData).length === 0){
                return res.status(400).json({error : "taskId , userId and updateData fields are required"})
            }

            const task = await TaskService.updateTask(taskId,userId,updateData) //corrected before it was {taskId,userId,updateData}

            return res.status(201).json(task);
        }
        catch(err){
            return res.status(500).json({error : err.message});
        }
    }
    
    static async deleteTask(req, res) {
    try {
    const taskId = req.params.id;
    const { userId } = req.body;

    if (!taskId || !userId) {
      return res.status(400).json({
        error: "taskId and userId required"
      });
    }

    await TaskService.deleteTask({
      taskId,
      userId
    });

    return res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

}

export default taskController;