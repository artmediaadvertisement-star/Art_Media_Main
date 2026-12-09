"use client";
export default function ErrorPage({reset}:{reset:()=>void}){return <main className="page-width pt-36 pb-24"><h1 className="text-3xl font-bold">This page is temporarily unavailable</h1><p className="my-4">Please try again, or contact the Art Media team for help.</p><button className="action-link" onClick={()=>reset()}>Try again</button> <a href="/contact">Contact us</a></main>}
