
export function renderAppLayout() {
    return `
        <div class="min-h-screen bg-base-200 lg:grid lg:grid-cols-[260px_1fr]">

            <!-- Sidebar -->
            <aside class="hidden bg-base-100 border-r border-base-300 lg:flex lg:flex-col">
                <div class="p-6">
                    <h1 class="text-2xl font-bold">TaskFlow</h1>
                </div>

                <nav class="px-4">
                    <ul class="menu w-full">
                        <li><a class="active">Dashboard</a></li>
                        <li><a>All Tasks</a></li>
                        <li><a>Categories</a></li>
                    </ul>
                </nav>

                <div class="mt-auto p-4">
                    <ul class="menu w-full">
                        <li><a>Settings</a></li>
                    </ul>
                </div>
            </aside>

            <!-- Main area -->
            <div class="min-w-0">
                <header class="navbar bg-base-100 border-b border-base-300 px-6">
                    <div class="flex-1">
                        <h2 class="text-lg font-semibold">Dashboard</h2>
                    </div>

                    <div class="flex-none">
                        <button class="btn btn-ghost btn-circle" aria-label="Toggle theme">
                            ☀
                        </button>
                    </div>
                </header>

                <main class="p-6">
                    <p>Welcome to TaskFlow!</p>
                </main>
            </div>

        </div>
    `;
}
