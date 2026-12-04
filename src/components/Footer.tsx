export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer class="py-6 text-center text-sm text-gray-500">
			&copy; {currentYear} Justin Cox
		</footer>
	);
}
