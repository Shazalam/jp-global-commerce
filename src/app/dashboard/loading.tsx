export default function DashboardLoading() {
    return (
        <div className="space-y-8 animate-pulse">
            <div className="space-y-3">
                <div className="h-8 w-64 bg-muted rounded-md" />
                <div className="h-4 w-96 bg-muted rounded-md" />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-32 border rounded-xl bg-muted/20" />
                ))}
            </div>

            <div className="h-[400px] border rounded-xl bg-muted/20" />
        </div>
    );
}
