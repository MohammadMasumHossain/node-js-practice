const fs = require("fs");

const content1 = "this is a content \n nodejs is awesome!!!";

try {
  fs.writeFileSync("./output/test-sync.txt", content1);
  console.log("filw written sync");
} catch (err) {
  console.err(err.message);
}
