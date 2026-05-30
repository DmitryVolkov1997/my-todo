import {useCallback, useState} from "react";

export const useConfirmDeletion = (deleteFn) => {
    const [isOpen, setIsOpen] = useState(false)
    const [payload, setPayload] = useState(null)

    const open = useCallback((data = null) => {
        setIsOpen(true)
        setPayload(data)
    }, [])

    const close = useCallback(() => {
        setIsOpen(false)
        setPayload(null)
    }, [])

    const confirm = useCallback(() => {
        if (payload) {
            deleteFn(payload)
            close()
        }
    }, [payload, deleteFn, close])

    return {
        isOpen,
        open,
        close,
        confirm
    }
}