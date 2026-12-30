import Link from "next/link";
export default function Page() {
  return <main><h1 className="text-3xl font-bold text-navy">Resources</h1><p className="mt-3"><Link className="text-brand" href="/resources">Open the resource library</Link></p></main>;
}
