
export function PageHeading({ title, description }) {
    return `
        <div class="mb-6">
            <h1 id="page-title" class="text-2xl font-bold">${title}</h1>
            <p class="mt-1 text-sm text-base-content/60">${description}</p>
        </div>
    `;
}
