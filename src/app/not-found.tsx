import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap narrow">
      <p className="eyebrow">Not found</p>
      <h1>That page is not in the ledger.</h1>
      <p className="lede">The program or filter may have moved. Start from the directory.</p>
      <p>
        <Link href="/">Back to the directory</Link>
      </p>
    </div>
  );
}
