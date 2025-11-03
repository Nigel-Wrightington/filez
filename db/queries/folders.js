// db/queries/folders.js
import db from "#db/client.js";

export async function getAllFolders() {
  const result = await db.query("SELECT * FROM folders ORDER BY id;");
  return result.rows;
}

export async function getFolderById(id) {
  const result = await db.query(
    `
    SELECT 
      folders.*, 
      COALESCE(json_agg(files.*) FILTER (WHERE files.id IS NOT NULL), '[]') AS files
    FROM folders
    LEFT JOIN files ON files.folder_id = folders.id
    WHERE folders.id = $1
    GROUP BY folders.id;
    `,
    [id]
  );

  return result.rows[0]; // undefined if not found
}
