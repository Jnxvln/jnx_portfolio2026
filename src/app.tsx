import { Meta, MetaProvider } from "@solidjs/meta";
import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import "./app.css";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import BackToTop from "~/components/BackToTop";
import { OG_IMAGE, SITE_NAME } from "~/lib/site";

export default function App() {
	return (
		<Router
			root={(props) => (
				<MetaProvider>
					{/* Shared link-preview tags; each page sets its own title and description via PageMeta */}
					<Meta property="og:type" content="website" />
					<Meta property="og:site_name" content={SITE_NAME} />
					<Meta property="og:image" content={OG_IMAGE} />
					<Meta name="twitter:card" content="summary_large_image" />

					<div class="min-h-screen flex flex-col">
						<Navbar />
						<main class="flex-1 w-full">
							<Suspense>{props.children}</Suspense>
						</main>
						<Footer />
						<BackToTop />
					</div>
				</MetaProvider>
			)}
		>
			<FileRoutes />
		</Router>
	);
}
