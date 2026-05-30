import {useEffect} from "react";

export const useEscapeKey = (callback) => {
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') {
                callback()
            }
        }

        window.addEventListener('keydown', handleKey)

        return () => window.removeEventListener('keydown', handleKey)
    }, [callback])
}