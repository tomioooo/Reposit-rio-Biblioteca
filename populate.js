#! /usr/bin/env node

console.log(
  'This script populates some test musicas by Mitski to your database. Specified database as argument - e.g.: node populatedb "mongodb+srv://cooluser:coolpassword@cluster0.cojoign.mongodb.net/local_library?retryWrites=true&w=majority&appName=Cluster0"'
);

// Get arguments passed on command line
const userArgs = process.argv.slice(2);

const Musica = require("./models/musicas");

const musicas = [];

const mongoose = require("mongoose");

const mongoDB = userArgs[0];

main().catch((err) => console.log(err));

async function main() {
  console.log("Debug: About to connect");
  await mongoose.connect(mongoDB);
  console.log("Debug: Should be connected?");
  await createMusicas();
  console.log("Debug: Closing mongoose");
  await mongoose.connection.close();
}

async function musicaCreate(index, titulo, autor, ano, album) {
  const musicadetail = {
    titulo,
    autor,
    ano,
    album
  };

  const musica = new Musica(musicadetail);
  await musica.save();
  musicas[index] = musica;
  console.log(`Added musica: ${titulo}`);
}

async function createMusicas() {
  console.log("Adding Musicas");
  await Promise.all([
    musicaCreate(
      0,
      "Your Best American Girl",
      "Mitski",
      2018,
      "Be the Cowboy"
    ),
    musicaCreate(
      1,
      "Nobody",
      "Mitski",
      2018,
      "Be the Cowboy"
    ),
    musicaCreate(
      2,
      "Washing Machine Heart",
      "Mitski",
      2018,
      "Be the Cowboy"
    ),
    musicaCreate(
      3,
      "Francis Forever",
      "Mitski",
      2014,
      "Bury Me at Makeout Creek"
    ),
    musicaCreate(
      4,
      "First Love / Late Spring",
      "Mitski",
      2014,
      "Bury Me at Makeout Creek"
    ),
    musicaCreate(
      5,
      "Townie",
      "Mitski",
      2014,
      "Bury Me at Makeout Creek"
    ),
    musicaCreate(
      6,
      "Happy",
      "Mitski",
      2016,
      "Puberty 2"
    )
  ]);
}