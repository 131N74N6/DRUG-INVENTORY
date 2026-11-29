export type AlertState = {
    message: string | null;
    setMessage: (message: string | null) => void;

    resetAlertState: () => void;
}