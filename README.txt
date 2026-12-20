SIYARAMAPPS PORTAL — PUBLIC RELEASE
Open index.html in a browser. Upload the contents of this folder to a static website host. No backend required.
Update manuals: replace the PDF in manuals/ using the same filename, or edit its manual URL in site-config.js to a public Google Drive link. For Drive use Manage versions to retain the same link. Update version labels in the same config. Set launch URLs and supportEmail there. Never put secrets in this public file.
Maintenance: review policies periodically and update their revision dates. Verify actual OAuth scopes, hosting logs, retention, licensing, application features and URLs. Check all PDFs for personal information. SanghLekha guide is a condensed general guide; original organisation manual not included to avoid publishing organisation-specific information. Vatasvattha guide is requirements-derived and not runtime verified. ParivaikLekha PDF is the supplied test candidate. Product spelling follows the request. The portal uses standalone HTML, CSS and JavaScript. No live hosting or browser testing performed.

Architecture diagram: replace assets/licensing-architecture.png to update the image without changing HTML. The diagram represents the target shared architecture, not verified live deployment.

Portal logo: replace assets/logo.webp with your new WebP image using the same filename. All page headers use this shared image.

Demo requests: each application page has a local form that opens Gmail compose or the default email application. The visitor must send the message. The recipient is supportEmail in site-config.js. No backend, database or portal authentication is used. Each application manages its own 14-day demo validity. Launch links open in a new tab; unset launch URLs remain hidden.
