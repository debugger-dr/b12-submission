const crypto = require("crypto");
const https = require("https");

// ✅ Replace with your real data
const payload = {
  action_run_link: "https://github.com/YOUR_USERNAME/b12-submission/actions/runs/123456789",
  email: "harryahmad809@gmail.com",
  name: "Harry Ahmad",
  repository_link: "https://github.com/YOUR_USERNAME/YOUR_REPO",
  resume_link: "https://www.linkedin.com/in/sharaz-ahmad-b436b4403/",
  timestamp: new Date().toISOString()
};

// ✅ Sort keys alphabetically
const sortedPayload = JSON.stringify(Object.keys(payload).sort().reduce((obj, key) => {
  obj[key] = payload[key];
  return obj;
}, {}));

// ✅ Create signature
const secret = "hello-there-from-b12";
const signature = crypto
  .createHmac("sha256", secret)
  .update(sortedPayload)
  .digest("hex");

const options = {
  hostname: "b12.io",
  path: "/apply/submission",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(sortedPayload),
    "X-Signature-256": `sha256=${signature}`
  }
};

// ✅ Send request
const req = https.request(options, (res) => {
  let data = "";

  res.on("data", chunk => data += chunk);

  res.on("end", () => {
    console.log("Response:", data);
  });
});

req.on("error", (error) => {
  console.error(error);
});

req.write(sortedPayload);
req.end();
