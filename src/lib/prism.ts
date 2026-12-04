import Prism from "prismjs";

// Prism's language components expect a global Prism to exist
(globalThis as any).Prism = Prism;

export default Prism;
