// db/queries/files.js
import db from "#db/client.js";

export async function getAllFiles() {
  const result = await db.query(`
    SELECT files.*, folders.name AS folder_name
    FROM files
    JOIN folders ON files.folder_id = folders.id
    ORDER BY files.id;
  `);
  return result.rows;
}

export async function createFile(folderId, { name, size }) {
  const result = await db.query(
    `
    INSERT INTO files (name, size, folder_id)
    VALUES ($1, $2, $3)
    RETURNING *;
    `,
    [name, size, folderId]
  );
  return result.rows[0];
}
