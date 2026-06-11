export function renderBreadcrumb(text) {
  const breadcrumb = document.querySelector(".breadcrumbs");

  if (breadcrumb) {
    breadcrumb.innerHTML = text;
  }
}