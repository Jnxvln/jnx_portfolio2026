import { Meta, Title } from "@solidjs/meta";
import { SITE_DESCRIPTION, SITE_NAME } from "~/lib/site";

// Sets the tab title plus the description and link-preview text for a page.
// Every route renders one; without a title it falls back to the home page title.
export default function PageMeta(props: { title?: string; description?: string }) {
	const title = () => (props.title ? `${props.title} | ${SITE_NAME}` : `${SITE_NAME} | Software Developer`);
	const description = () => props.description ?? SITE_DESCRIPTION;

	return (
		<>
			<Title>{title()}</Title>
			<Meta name="description" content={description()} />
			<Meta property="og:title" content={title()} />
			<Meta property="og:description" content={description()} />
		</>
	);
}
