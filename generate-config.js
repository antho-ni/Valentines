const fs = require("fs");

const config = `const SUPABASE_CONFIG = {
  url: "${process.env.SUPABASE_URL || ""}",
  key: "${process.env.SUPABASE_KEY || ""}",
};
`;

fs.writeFileSync("config.js", config);
console.log("config.js generated from Netlify environment variables.");
