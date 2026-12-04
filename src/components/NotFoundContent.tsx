import { HttpStatusCode } from "@solidjs/start";
import PageMeta from "~/components/PageMeta";
import PageTitle from "~/components/PageTitle";
import InlineLink from "~/components/InlineLink";

export default function NotFoundContent(props: { title?: string }) {
	const title = () => props.title ?? "Page Not Found";

	return (
		<div class="px-8">
			{/* Error pages shouldn't claim a canonical address */}
			<PageMeta title={title()} canonical={false} />
			<HttpStatusCode code={404} />
			<div class="py-5">
				<PageTitle title={title()} />
			</div>
			<div class="flex flex-col gap-2">
				<p>Try using the navigation bar at the top of the page.</p>
				<p>
					<InlineLink href="/" text="Return home" colored />
				</p>
			</div>
		</div>
	);
}
