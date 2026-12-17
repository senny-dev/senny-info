/**
 * サイト全体の設定値。変更はここだけで完結するようにしています。
 */

/** 閲覧用パスワード（クライアント側のみの簡易ロックです） */
export const SITE_PASSWORD = 'sorachat';

/**
 * パスワード画面を出すか。.env で VITE_SITE_LOCK=false にすると無効になります（ビルド時に反映）。
 */
export const LOCK_ENABLED = import.meta.env.VITE_SITE_LOCK !== 'false';

/** 解除状態を保存する sessionStorage のキー */
export const AUTH_STORAGE_KEY = 'senny_home_unlocked_v1';

/** 利用規約ページ（public/rule.html）。アンカー付きで使います */
export const RULES_PATH = '/rule.html';

/** 連絡先メールアドレス */
export const CONTACT_EMAIL = 'xianrensugar@gmail.com';

/** sorachat のユーザー名 */
export const SORACHAT_USERNAME = 'sennin_sugar';

/** お知らせに「NEW」を付ける期間（日） */
export const NEW_BADGE_DAYS = 14;
