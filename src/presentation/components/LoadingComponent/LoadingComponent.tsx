
interface LoadingProps {
    fullscreen?: boolean; // Si quieres que ocupe toda la pantalla
    text?: string; // Mensaje opcional debajo del spinner
}
export const LoadingComponent = ({ fullscreen, text }: LoadingProps) => {

    return (
        <div
            className={`flex flex-col items-center justify-center ${fullscreen ? "h-screen w-screen" : "p-4"
                }`}
        >
            {/* Spinner */}
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-highlight border-t-transparent" />

            {/* Texto opcional */}
            {text && (
                <p className="mt-4 text-secondary text-sm font-medium">{text}</p>
            )}
        </div>
    );
};