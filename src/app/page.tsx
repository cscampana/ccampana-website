import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Caike Campana",
  alternates: { canonical: "/en/" },
};

const redirectScript = `(function(){try{var l=(navigator.language||"").toLowerCase();var t=l.indexOf("pt")===0?"/pt/":"/en/";window.location.replace(t+window.location.search+window.location.hash);}catch(e){window.location.replace("/en/");}})();`;

export default function RootRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <p style={{ padding: "2rem" }}>
          <a href="/en/">English</a> · <a href="/pt/">Português</a>
        </p>
      </noscript>
    </>
  );
}
