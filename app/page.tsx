export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24 }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>
        Do I Need a Jacket?
      </h1>
      <p style={{ opacity: 0.8, marginBottom: 24 }}>
        If you can read this, your Next.js app is wired correctly.
      </p>
      <label>
        Try typing here:{" "}
        <input
          placeholder="ZIP or address"
          style={{
            padding: 8,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </label>
    </main>
  );
}
