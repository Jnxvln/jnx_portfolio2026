import PageMeta from "~/components/PageMeta";
import PageTitle from "~/components/PageTitle";
import ContactLinks from "~/components/ContactLinks";

export default function Contact() {
	return (
		<div class="flex flex-col gap-6 max-w-5xl mx-auto">
			<PageMeta title="Contact" description="Get in touch with Justin Cox by email, LinkedIn, or GitHub." />
			<div class="my-5">
				<PageTitle title="Contact" isCentered />
			</div>

			<div class="flex flex-col gap-6 px-8">
				<p>Reach me by email or on any of the socials below.</p>
				<ContactLinks />
			</div>
		</div>
	);
}
