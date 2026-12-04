import ClientPage from "./ClientPage";

export function generateStaticParams() {
  return [{ sessionId: "1" }];
}

export default function Page() {
  return <ClientPage />;
}
