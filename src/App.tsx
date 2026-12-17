import { useEffect, useState, type ComponentType } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LinkChooserProvider } from './components/LinkChooser';
import { PasswordGate } from './components/PasswordGate';
import { useI18n, type MessageKey } from './i18n/LanguageProvider';
import { isUnlocked } from './lib/auth';
import { LOCK_ENABLED } from './config';
import { useRoute, type ViewName } from './lib/router';
import { HomePage } from './pages/HomePage';
import { SorachatPage } from './pages/SorachatPage';
import { AccountPage } from './pages/AccountPage';
import { NewsPage } from './pages/NewsPage';
import { CreatorPage } from './pages/CreatorPage';
import { ContactPage } from './pages/ContactPage';
import { PersolPage } from './pages/PersolPage';

/** 画面（#ハッシュ）と対応するページ。ページを追加するときはここに1行足すだけです。 */
const PAGES: Record<ViewName, ComponentType> = {
  home: HomePage,
  sorachat: SorachatPage,
  account: AccountPage,
  news: NewsPage,
  creator: CreatorPage,
  contact: ContactPage,
  persol: PersolPage,
};

const VIEW_TITLE: Record<ViewName, MessageKey> = {
  home: 'titleHome',
  sorachat: 'titleSorachat',
  account: 'titleAccount',
  news: 'titleNews',
  creator: 'titleCreator',
  contact: 'titleContact',
  persol: 'titlePersol',
};

function Site() {
  const { t } = useI18n();
  const route = useRoute();
  const Page = PAGES[route.view];
  const viewTitle = route.newsId ? null : t(VIEW_TITLE[route.view]);

  // 画面が変わったら先頭へ
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.view, route.newsId]);

  useEffect(() => {
    if (viewTitle) document.title = `${viewTitle} – sennin lab`;
  }, [viewTitle]);

  return (
    <LinkChooserProvider>
      <AmbientBackground />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* キーを変えると画面切り替えのアニメーションが再生される */}
          <div key={`${route.view}:${route.newsId ?? ''}`} className="animate-fade-up">
            <Page />
          </div>
        </main>
        <Footer />
      </div>
    </LinkChooserProvider>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(() => !LOCK_ENABLED || isUnlocked());

  // 未解除のときはサイトの中身を描画しない
  return unlocked ? <Site /> : <PasswordGate onUnlock={() => setUnlocked(true)} />;
}
