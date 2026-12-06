export function renderAppLayout() {
    return `
        <div class="drawer min-h-screen lg:drawer-open">
            <input id="app-drawer" type="checkbox" class="drawer-toggle" />

            <!-- Main content -->
            <div class="drawer-content min-w-0 bg-base-200">
                <header class="navbar bg-base-100 border-b border-base-300 px-4 lg:px-6">
                    <div class="flex-none lg:hidden">
                        <label
                            for="app-drawer"
                            class="btn btn-ghost btn-circle drawer-button"
                            aria-label="Open navigation"
                        >
                            <i data-lucide="menu" aria-hidden="true"></i>
                        </label>
                    </div>

                    <div class="flex-1">
                        <h1 class="text-lg font-semibold">Dashboard</h1>
                    </div>

                    <div class="flex-none">
                        <button
                            type="button"
                            class="btn btn-ghost btn-circle"
                            aria-label="Toggle theme"
                        >
                            <i data-lucide="sun" aria-hidden="true"></i>
                        </button>
                    </div>
                </header>

                <main class="p-4 lg:p-6">
                    <p>Welcome to TaskFlow!</p>
                </main>
            </div>

            <!-- Sidebar -->
            <div class="drawer-side z-50">
                <label
                    for="app-drawer"
                    aria-label="Close navigation"
                    class="drawer-overlay"
                ></label>

                <aside class="min-h-full w-[260px] border-r border-base-300 bg-base-100">
                    <div class="p-6">
                        <h2 class="text-2xl font-bold">TaskFlow</h2>
                    </div>

                    <nav class="px-4" aria-label="Main navigation">
                        <ul class="menu w-full">
                            <li>
                                <button type="button" class="active">
                                    Dashboard
                                </button>
                            </li>
                            <li>
                                <button type="button">
                                    All Tasks
                                </button>
                            </li>
                            <li>
                                <button type="button">
                                    Categories
                                </button>
                            </li>
                        </ul>
                    </nav>

                    <div class="mt-auto p-4">
                        <ul class="menu w-full">
                            <li>
                                <button type="button">Settings</button>
                            </li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    `;
}
