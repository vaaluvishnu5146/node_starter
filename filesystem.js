const fs = require("fs");

function createDir() {
  fs.mkdir("files", () => {
    console.log("Folder created");
  });
}

function createFile() {
  fs.writeFileS("./files/vishnu.txt", "Vishnu is FSD Mentor", "utf8", (err) => {
    if (err) console.log("Error", err);
    else console.log("File created");
  });
  console.log("After file creation");
}
