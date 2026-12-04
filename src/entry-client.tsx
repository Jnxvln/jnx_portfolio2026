// @refresh reload
import { mount, StartClient } from "@solidjs/start/client";
import "./app.css";

// After a new deploy, an open tab may request code chunks that no longer exist.
// Reloading picks up the new build instead of leaving the page broken.
window.addEventListener("unhandledrejection", (event) => {
	if (
		event.reason instanceof TypeError &&
		/dynamically imported module/.test(event.reason.message)
	) {
		event.preventDefault();
		window.location.reload();
	}
});

mount(() => <StartClient />, document.getElementById("app")!);
