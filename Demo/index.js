const {
  createReadStream,
  createWriteStream,

  readFile,
  writeFile,
  appendFile,
} = require("node:fs");
const { pipeline } = require("node:stream");
const { createServer } = require("node:http");
const { resolve } = require("node:path");
const { createGzip } = require("node:zlib");
/**Q1)1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade) 
• Input Example: "./big.txt" 
• Output Example: log each chunk 

const readStream = createReadStream(`./big.txt`, { encoding: "utf-8" });
readStream.on("data", (chunk) => {
  console.log(chunk);
});

*/

/**Q2)2. Use readable and writable streams to copy content from one file to another. (0.5 Grade) 
• Input Example: "./source.txt", "./dest.txt" 
• Output Example: File copied using streams

const readFileStream = createReadStream("./source.txt", { encoding: "utf-8" });
const writeFileStream = createWriteStream("./dest.txt");

pipeline(readFileStream, writeFileStream, (err) => {
  if (err) {
    console.log({ err });
  }else{
    console.log(`File copied using streams`)}

});

 */
/**Q2 */
/** Part2: Simple CRUD Operations Using HTTP ( 5.5 Grades): 
For all the following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json). 

const usersFile = "./users.txt";

const server = createServer((req, res) => {
  const { url, method } = req;
  if (url === "/user" && method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const newUser = JSON.parse(body);
      readFile(usersFile, "utf-8", (err, data) => {
        if (err) {
          console.log(err);
          return res.end("Error reading users file");
        }
        const users = JSON.parse(data || "[]");
        const emailExists = users.find((user) => user.email === newUser.email);
        if (emailExists) {
          return res.end("Email already exists");
        }
        newUser.id = Date.now();
        users.push(newUser);
        writeFile(usersFile, JSON.stringify(users), (err) => {
          if (err) {
            console.log(err);
            return res.end("Error writing users file");
          }
          res.end("User Created Successfully");
        });
      });
    });
  }
  if (url.startsWith("/user/") && method === "GET") {
    const id = Number(url.split("/")[2]);

    readFile(usersFile, "utf-8", (err, data) => {
      if (err) {
        return res.end("Error reading users file");
      }

      const users = JSON.parse(data || "[]");

      const user = users.find((user) => user.id === id);

      if (!user) {
        return res.end("User not found");
      }

      res.end(JSON.stringify(user));
    });
  }

  if (url === "/user" && method === "GET") {
    readFile(usersFile, "utf-8", (err, data) => {
      if (err) {
        return res.end("Error reading users file");
      }
      res.end(data);
    });
  }
  if (url.startsWith("/user/") && method === "PATCH") {
    const id = Number(url.split("/")[2]);

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const updates = JSON.parse(body);

      readFile(usersFile, "utf-8", (err, data) => {
        if (err) {
          return res.end("Error reading users file");
        }

        const users = JSON.parse(data || "[]");

        const userIndex = users.findIndex((user) => user.id === id);

        if (userIndex === -1) {
          return res.end("User not found");
        }

        users[userIndex] = {
          ...users[userIndex],
          ...updates,
        };

        writeFile(usersFile, JSON.stringify(users, null, 2), (err) => {
          if (err) {
            return res.end("Error writing users file");
          }

          res.end("User updated successfully");
        });
      });
    });
  }
  if (url.startsWith("/user/") && method === "DELETE") {
    const id = Number(url.split("/")[2]);
    readFile(usersFile, "utf-8", (err, data) => {
      if (err) {
        return res.end("Error reading users file");
      }
      const users = JSON.parse(data || "[]");
      const userIndex = users.findIndex((user) => user.id === id);
      if (userIndex === -1) {
        return res.end("User not found");
      }
      users.splice(userIndex, 1);
      writeFile(usersFile, JSON.stringify(users, null, 2), (err) => {
        if (err) {
          return res.end("Error writing users file");
        }
        res.end("User deleted successfully");
      });
    });
  }
});
server.listen(3000, () => {
  console.log(`App is running on port 3000!!🖤 `);
});

*/

/**Q2 3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade) 
• Input Example: "./data.txt", "./data.txt.gz" 
 * 
 * const readStream = createReadStream("./data.txt");
const writeStream = createWriteStream("./data.txt.gz");

pipeline(readStream, createGzip(), writeStream, (err) => {
  if (err) {
    console.log("Compression Failed", err);
  } else {
    console.log("File compressed successfully");
  }
});
 * 
*/
