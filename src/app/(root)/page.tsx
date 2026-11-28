import Link from "next/link";
import { defaultLocale, defaultSet, localeLabel, locales } from "@/lib/i18n";

// 站点是纯静态的，没有服务端可以读 Accept-Language，所以根路径在浏览器里按语言跳转。
// 脚本内联在页面里，赶在渲染前执行；没开脚本时下面的四个链接就是入口。
const redirect = `(function(){var s=${JSON.stringify(locales)},d=${JSON.stringify(defaultSet)},p=navigator.languages||[navigator.language||""];for(var i=0;i<p.length;i++){var l=String(p[i]).toLowerCase().split("-")[0];if(s.indexOf(l)>=0){location.replace("/"+l+"/"+d[l]);return}}location.replace("/${defaultLocale}/${defaultSet[defaultLocale]}")})()`;

export default function Home() {
  return (
    <main className="gate">
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <h1>COLORS</h1>
      <nav>
        {locales.map((l) => (
          <Link key={l} href={`/${l}/${defaultSet[l]}`} hrefLang={l}>
            {localeLabel[l]}
          </Link>
        ))}
      </nav>
    </main>
  );
}
