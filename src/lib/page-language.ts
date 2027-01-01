// Only these overviews have translated main content. The migration notice,
// French service pages and account routes keep the default language.
export function pageLanguage(pathname: string) {
  switch (pathname) {
    case "/en":
    case "/en/":
      return "en-CA";
    case "/es":
    case "/es/":
      return "es";
    default:
      return "fr-CA";
  }
}
