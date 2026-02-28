  const { DataTypes } = require("sequelize");
  const { v4: uuidv4 } = require("uuid");

  module.exports = (sequelize) => {
    const Task = sequelize.define("Task", 
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: () => uuidv4(),
      },

      userId: {
        type: DataTypes.UUID,
        allowNull: false,
      },

      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      dueDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },

      priority: {
        type: DataTypes.ENUM("LOW", "MED", "HIGH"),
        allowNull: true,
      },

      reminder: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      timestamps: true,
      paranoid: true  //enables soft delete
    }
    );

    return Task;
  };