
module.exports = (sequelize, DataTypes) => {
  const Cancion = sequelize.define("Cancion", {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    archivo: {
      type: DataTypes.STRING, 
      allowNull: false
    },
    imagen:{
     type: DataTypes.STRING, allowNull: false 
    }
  });
  return Cancion;
};
