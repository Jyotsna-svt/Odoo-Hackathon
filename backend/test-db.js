require("dotenv").config();

const supabase = require("./config/supabase");

async function testConnection() {
  const { data, error } = await supabase
    .from("users")
    .select("*");

  if (error) {
    console.log("❌ Connection failed:", error.message);
    return;
  }

  console.log("✅ Supabase connected!");
  console.log("Users:", data);
}

testConnection();