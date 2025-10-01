async function sendUser() {
  const response = await fetch("/users/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "test@test.com", password: "12345" })
  });

  const data = await response.json();
  alert("Usuario creado con ID: " + data.id);
}
