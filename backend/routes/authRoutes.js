const express = require("express");
const supabase = require("../config/supabase");

const router = express.Router();

router.post("/signup", async (req, res) => {
  const {
    email,
    password,
    name,
    employeeId,
    role
  } = req.body;

  const { data, error } = await supabase.auth.signUp({
    email,
    password
  });

  if (error) {
    return res.status(400).json({
      error: error.message
    });
  }

  const { data: employee, error: employeeError } =
    await supabase
      .from("users")
      .insert({
        id: data.user.id,
        employee_id: employeeId,
        name: name,
        email: email,
        role: role
      })
      .select()
      .single();

  if (employeeError) {
    return res.status(400).json({
      error: employeeError.message
    });
  }

  res.json({
    message: "Signup successful",
    user: employee
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password
    });

  if (error) {
    return res.status(401).json({
      error: error.message
    });
  }

  res.json({
    message: "Login successful",
    user: data.user,
    session: data.session
  });
});

module.exports = router;