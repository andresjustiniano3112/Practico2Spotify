module.exports = (sequelize, DataTypes) => {
  const Artista = sequelize.define("Artista", {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    imagen: {
      type: DataTypes.STRING
    }
  });
  return Artista;
};
