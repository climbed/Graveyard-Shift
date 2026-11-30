const form = document.querySelector("#login-form");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
	event.preventDefault();
	message.textContent = "Checking credentials…";
	
	const data = Object.fromEntries(new FormData(form));
	
	try {
		const response = await fetch("/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});
		
		const result = await response.json();
		if (!response.ok) throw new Error(result.error || "Login failed.");
					  
					  // spooky exposed token
					  localStorage.setItem("token", result.token);
		message.textContent = "User token issued. Continue to the admin page.";
		const link = document.createElement("a");
		link.href = "/admin";
		link.textContent = " Open the graveyard console";
		message.append(link);
	} catch (error) {
		message.textContent = error.message;
	}
});
