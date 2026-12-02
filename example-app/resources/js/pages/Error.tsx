interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <>
            <div className="flex min-h-screen items-center justify-center bg-paper px-6 text-ink">
                <main className="flex items-center gap-4 text-ink-soft">
                    <span className="border-r border-ink/10 pr-4 font-serif text-2xl font-semibold text-ink">
                        {error.status}
                    </span>
                    <p className="text-sm">{error.message}</p>
                </main>
            </div>
        </>
    );
}
