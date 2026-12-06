
import { PageHeading } from '../components/page-heading.js';

export function PlaceholderPage({ title, description }) {
    return `
        <section>
            ${PageHeading({ title, description })}

            <p class="text-base-content/60">
                This page is under development.
            </p>
        </section>
    `;
}
