import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Categorie = sequelize.define("Categorie", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: "categories",
  timestamps: false
});

export default Categorie;
