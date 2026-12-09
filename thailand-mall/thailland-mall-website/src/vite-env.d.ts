/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_NAME?: string;
  readonly VITE_DEFAULT_LANG?: string;
  readonly VITE_CMS_MODE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
