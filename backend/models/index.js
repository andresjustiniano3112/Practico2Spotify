// backend/models/index.js
const { Sequelize, DataTypes } = require("sequelize");
const dbConfig = require("../config/db.config.js");

const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  storage: dbConfig.storage,
  logging: false
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Genero = require("./genero")(sequelize, DataTypes);
db.Artista = require("./artista")(sequelize, DataTypes);
db.Album = require("./album")(sequelize, DataTypes);
db.Cancion = require("./cancion")(sequelize, DataTypes);
db.ArtistaxGenero = require("./artistaxgenero")(sequelize); // sin DataTypes




db.Artista.belongsToMany(db.Genero, {
  through: db.ArtistaxGenero,
  as: "generos",
  foreignKey: "artistaId",
  otherKey: "generoId"
});
db.Genero.belongsToMany(db.Artista, {
  through: db.ArtistaxGenero,
  as: "artistas",
  foreignKey: "generoId",
  otherKey: "artistaId"
});


db.Artista.hasMany(db.Album, {
  as: "albums",
  foreignKey: "artistaId",
  onDelete: "CASCADE"
});
db.Album.belongsTo(db.Artista, {
  as: "artista",
  foreignKey: "artistaId"
});


db.Album.hasMany(db.Cancion, {
  as: "canciones",
  foreignKey: "albumId",
  onDelete: "CASCADE"
});
db.Cancion.belongsTo(db.Album, {
  as: "album",
  foreignKey: "albumId"
});

module.exports = db;
