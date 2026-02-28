  const { DataTypes } = require("sequelize");
  const { v4: uuidv4 } = require("uuid");

  module.exports = (sequelize) => {
    const User = sequelize.define("User", 
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: () => uuidv4(),
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },

      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      dob: {
        type: DataTypes.DATE,
        allowNull: true,
      },

      address: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      gender: {
        type: DataTypes.ENUM("MALE", "FEMALE", "OTHER"),
        allowNull: false,
      },

      passwordHash: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
    timestamps: true
    }
  );

    return User;
  };