const fs = require("fs");

// fs.writeFileSync("./output/temp.text", "this is a temp file");
// console.log("temp file created");

// if (fs.existsSync("./output/temp.text")) {
//   console.log("file exit!");
//   fs.unlinkSync("./output/temp.text");
//   console.log("file deleted");
// }

fs.writeFile("./output/temp2.txt", "this is a temp2 file", (err) => {
  if (err) return console.error(err.message);

  console.log("temp2 file created");

  fs.unlink("./output/temp2.txt", (err) => {
    if (err) {
      console.error("error:", err.message);
    } else {
      console.log("temp2 file delete");
    }
  });
});
