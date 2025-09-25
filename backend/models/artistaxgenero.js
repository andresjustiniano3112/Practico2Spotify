
module.exports = (sequelize) => {
  const ArtistaxGenero = sequelize.define(
    "ArtistaxGenero",
    {},
    { timestamps: false }
  );
  return ArtistaxGenero;
};
