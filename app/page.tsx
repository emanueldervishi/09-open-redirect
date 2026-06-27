export default function Page() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 48 }}>
      <h1>Open Redirect</h1>
      <p>The redirect endpoint trusts the next query parameter.</p>
      <a href="/api/redirect?next=https://example.com/phishing">Try redirect</a>
    </main>
  );
}
