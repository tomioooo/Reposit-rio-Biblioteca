const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const MusicaSchema = new Schema({
  titulo: { type: String, required: true, minLength: 3, maxLength: 100 },
  autor: { type: String, required: true, minLength: 3, maxLength: 100 },
  ano: { type: Number, required: true },
  album: { type: String, required: true, minLength: 3, maxLength: 100 },
});

// Virtual for musica's URL
MusicaSchema.virtual("url").get(function () {
  // We don't use an arrow function as we'll need the this object
  return `/catalog/musica/${this._id}`;
});

// Export model
module.exports = mongoose.model("Musica", MusicaSchema);