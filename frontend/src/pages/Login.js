const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    // SAVE TOKEN CORRECTLY
    localStorage.setItem("token", res.data.token);

    // redirect
    navigate("/");
  } catch (err) {
    console.error(err);
    setError("Invalid credentials");
  }
};