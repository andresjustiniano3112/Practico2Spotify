// backend/models/genero.js
module.exports = (sequelize, DataTypes) => {
  const Genero = sequelize.define("Genero", {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    imagen: {
      type: DataTypes.STRING 
    }
  });
  return Genero;
};
