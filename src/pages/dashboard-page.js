
import { PageHeading } from '../components/page-heading.js';

export function DashboardPage() {
    return `
        <section>
            ${PageHeading({
                title: 'Dashboard',
                description: 'Welcome back! Here is your overview.',
            })}

            <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div class="stat rounded-box bg-base-100 shadow-sm">
                    <div class="stat-title">Total Tasks</div>
                    <div class="stat-value">12</div>
                    <div class="stat-desc">All your tasks</div>
                </div>

                <div class="stat rounded-box bg-base-100 shadow-sm">
                    <div class="stat-title">Completed</div>
                    <div class="stat-value">8</div>
                    <div class="stat-desc">Tasks finished</div>
                </div>

                <div class="stat rounded-box bg-base-100 shadow-sm">
                    <div class="stat-title">Pending</div>
                    <div class="stat-value">4</div>
                    <div class="stat-desc">Still to do</div>
                </div>

                <div class="stat rounded-box bg-base-100 shadow-sm">
                    <div class="stat-title">Categories</div>
                    <div class="stat-value">6</div>
                    <div class="stat-desc">Your task groups</div>
                </div>
            </div>
        </section>
    `;
}
