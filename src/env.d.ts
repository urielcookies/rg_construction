interface ImportMetaEnv {
	/** EversCodeAPI base URL, e.g. https://api.everscode.com */
	readonly PUBLIC_QUOTE_API_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
