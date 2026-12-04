export type PageImage = {
	src: string;
	alt: string;
};

export type ParagraphBlock = {
	id: string;
	type: "paragraph";
	text: string; // Supports inline markdown: `code`, **bold**, *italic*, [links](/url)
	images?: PageImage[]; // Up to 2; the layout alternates sides per block
};

// New block kinds (heading, quote, etc.) join this union as they're added.
export type PageBlock = ParagraphBlock;
