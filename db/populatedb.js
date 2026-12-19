#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR ( 255 ) UNIQUE NOT NULL,text VARCHAR ( 255 ) NOT NULL,time_added TIMESTAMP 

);

INSERT INTO messages (username,text,time_added) 
VALUES
  ('Cyber Wolf95','FIRST!!! Just stopping by to say your site is totally rad. 10/10!','1996-08-20 09:15:00'),
  ('Neon Ninja','Greetings from 1998! Your homepage is looking FANTASTIC. Keep those updates coming!','1998-02-10 12:35:00'),
  ('DJ_Floppy','I came here looking for free MP3s but found this awesome guestbook instead. LOL','2005-05-12 19:05:00'),
  ('Star Gazer','Your site is now officially bookmarked. See ya in cyberspace! \\(^_^)/','2010-09-12 02:15:00'),
  ('Pixel Princess','Awesome homepage!! Reminds me of the good old days of dial-up internet. Keep it up! :D','2017-03-10 08:25:00');


`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv[2],
  });

  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
