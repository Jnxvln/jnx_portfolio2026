import { Link, Meta, Title } from "@solidjs/meta";
import { useLocation } from "@solidjs/router";
import { Show } from "solid-js";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "~/lib/site";

// Sets the tab title plus the description and link-preview text for a page.
// Every route renders one; without a title it falls back to the home page title.
// The canonical URL points search engines at justinkcox.com, even when the page is
// reached through another address like the vercel.app one.
export default function PageMeta(props: { title?: string; description?: string; canonical?: boolean }) {
	const location = useLocation();
	const title = () => (props.title ? `${props.title} | ${SITE_NAME}` : `${SITE_NAME} | Software Developer`);
	const description = () => props.description ?? SITE_DESCRIPTION;
	const url = () => `${SITE_URL}${location.pathname}`;

	return (
		<>
			<Title>{title()}</Title>
			<Meta name="description" content={description()} />
			<Meta property="og:title" content={title()} />
			<Meta property="og:description" content={description()} />
			<Show when={props.canonical !== false}>
				<Link rel="canonical" href={url()} />
				<Meta property="og:url" content={url()} />
			</Show>
		</>
	);
}
