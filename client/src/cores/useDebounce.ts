import { useEffect, useState } from "react"

export default function useDebounce<SS>(delay: number, value: SS) {
    const [debouncedValue, setDebouncedValue] = useState<SS>(value);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [delay, value]);

    return debouncedValue;
}