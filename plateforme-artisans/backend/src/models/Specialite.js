import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Categorie from "./Categorie.js";

const Specialite = sequelize.define("Specialite", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  categorie_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "specialites",
  timestamps: false
});

// Relation avec Categorie
Specialite.belongsTo(Categorie, { foreignKey: "categorie_id" });
Categorie.hasMany(Specialite, { foreignKey: "categorie_id" });

export default Specialite;
