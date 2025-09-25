module.exports = (sequelize, DataTypes) => {
  const Album = sequelize.define("Album", {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    imagen: {
      type: DataTypes.STRING
    }
  }, {
    indexes: [
      { unique: true, fields: ["artistaId", "nombre"] }
    ]
  });
  return Album;
};
