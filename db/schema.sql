-- TODO
DROP TABLE IF EXISTS files;
DROP TABLE IF EXISTS folders;

CREATE TABLE folders (
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL
);

CREATE TABLE files (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    size INT NOT NULL,
    folder_id INT NOT NULL REFERENCES folders(id) ON DELETE CASCADE, 
    -- //ensures that deleting a folder automatically deletes its files.
    
    UNIQUE (name, folder_id)
    -- ensures that the same file name can exist in different folders but not twice in the same folder.
);