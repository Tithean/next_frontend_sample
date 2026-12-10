
export default function DashboardLayout(
    {
        setting,
        user,
        children,
        sidebar
    }: {
        setting: React.ReactNode,
        user: React.ReactNode,
        children: React.ReactNode,
        sidebar: React.ReactNode,
    }
) {
    return(
        <section>
            <section>
                {sidebar}
            </section>
            <section>
                {setting}
            </section>
            <section>
                {children}
            </section>
            <section>
                {user}
            </section>
        </section>
    )
}