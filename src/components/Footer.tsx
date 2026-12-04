import { MUSIC_LINKS } from "~/lib/site";

const musicLinkClass = "underline underline-offset-2 hover:text-gray-800";

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer class="flex flex-col gap-1 py-6 text-center text-sm text-gray-500">
			<p>
				I also compose music:{" "}
				<a href={MUSIC_LINKS.audio} target="_blank" rel="noopener noreferrer" class={musicLinkClass}>
					Listen on audio.com
				</a>
				<span aria-hidden="true"> · </span>
				<a href={MUSIC_LINKS.scores} target="_blank" rel="noopener noreferrer" class={musicLinkClass}>
					Scores on MuseScore
				</a>
			</p>
			<p>&copy; {currentYear} Justin Cox</p>
		</footer>
	);
}
