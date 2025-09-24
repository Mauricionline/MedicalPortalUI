interface ErrorComponentProps {
    message?: string;
    fullscreen?: boolean;
}

export const ErrorComponent = ({ message = "Ocurrió un error.", fullscreen }: ErrorComponentProps) => (
    <div className={`flex flex-col items-center justify-center ${fullscreen ? "min-h-screen" : ""} p-6`}>
        <div className="text-error text-lg font-semibold mb-2">Error</div>
        <div className="text-text-secondary">{message}</div>
    </div>
);