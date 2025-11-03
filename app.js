// app.js
import express from "express";
import db from "#db/client.js";
import { getAllFiles, createFile } from "#db/queries/files.js";
import { getAllFolders, getFolderById } from "#db/queries/folders.js";

const app = express();
app.use(express.json()); // for parsing JSON bodies

// Root route (optional)
app.get("/", (req, res) => {
  res.send("Welcome to the Filez API!");
});

// GET /files → list all files with folder_name
app.get("/files", async (req, res, next) => {
  try {
    const files = await getAllFiles();
    res.json(files);
  } catch (err) {
    next(err);
  }
});

// GET /folders → list all folders
app.get("/folders", async (req, res, next) => {
  try {
    const folders = await getAllFolders();
    res.json(folders);
  } catch (err) {
    next(err);
  }
});

// GET /folders/:id → folder with array of its files
app.get("/folders/:id", async (req, res, next) => {
  try {
    const folder = await getFolderById(req.params.id);
    if (!folder) {
      return res.status(404).json({ error: "Folder not found" });
    }
    res.json(folder);
  } catch (err) {
    next(err);
  }
});

// POST /folders/:id/files → create new file in folder
app.post("/folders/:id/files", async (req, res, next) => {
  try {
    const folderId = req.params.id;
    const { name, size } = req.body;

    // Check if folder exists
    const folder = await getFolderById(folderId);
    if (!folder) {
      return res.status(404).json({ error: "Folder not found" });
    }

    // Validate body
    if (!req.body) {
      return res.status(400).json({ error: "Request body required" });
    }

    if (!name || !size) {
      return res
        .status(400)
        .json({ error: "Missing required fields: name, size" });
    }

    const newFile = await createFile(folderId, { name, size });
    res.status(201).json(newFile);
  } catch (err) {
    next(err);
  }
});

// Generic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
