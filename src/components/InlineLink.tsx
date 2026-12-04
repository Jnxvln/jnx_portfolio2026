export default function InlineLink(props: {
	href: string;
	text: string;
	colored?: boolean;
	external?: boolean;
}) {
	return (
		<a
			href={props.href}
			class={`font-bold underline ${props.colored ? "text-blue-700" : ""}`}
			{...(props.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
		>
			{props.text}
		</a>
	);
}
