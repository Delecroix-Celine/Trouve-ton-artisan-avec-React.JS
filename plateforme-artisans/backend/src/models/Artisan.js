import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Specialite from "./Specialite.js";

const Artisan = sequelize.define("Artisan", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  note: {
    type: DataTypes.DECIMAL(2, 1)
  },
  localisation: {
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT
  },
  image: {
    type: DataTypes.STRING
  },
  site_web: {
    type: DataTypes.STRING
  },
  specialite_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "artisans",
  timestamps: false
});

// Relation avec Specialite
Artisan.belongsTo(Specialite, { foreignKey: "specialite_id" });
Specialite.hasMany(Artisan, { foreignKey: "specialite_id" });

export default Artisan;
