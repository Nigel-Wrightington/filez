import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  console.log("seeding the database...");

  //clear existing data first
  await db.query("DELETE FROM files;");
  await db.query("DELETE FROM folders;");

  //insert folders
  const folderNames = ["Documents", "Pictures", "Music"];
  const folderResults = [];

  for (const name of folderNames) {
    const result = await db.query(
      "INSERT INTO folders (name) VALUES ($1) RETURNING *;",
      [name]
    );
    folderResults.push(result.rows[0]);
  }

  //insert files for each folder

  for (const folder of folderResults) {
    for (let i = 1; i <= 5; i++) {
      const fileName = `File_${i}_${folder.name}`;
      const size = Math.floor(Math.random() * 1000) + 100;
      await db.query(
        "INSERT INTO files (name, size, folder_id) VALUES ($1, $2, $3);",
        [fileName, size, folder.id]
      );
    }
  }
  console.log("We have laid thy seed");
}
