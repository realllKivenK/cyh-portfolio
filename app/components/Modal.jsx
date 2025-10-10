'use client';
import React from 'react'
import { useEffect, useRef } from 'react';

const Modal = ({ open, onClose, children, className = '' }) => {
    const ref = useRef(null)

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (open && !dialog.open) dialog.showModal()
        if (!open && dialog.open) dialog.close()
    }, [open])

    /*const handleBackdrop = (e) => {
        const dialog = ref.current
        const rect = dialog.getBoundClientRect()
        const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom
        if (!inside) onClose?.()
    }*/

        const handleBackdropClick = (e) => {
            if (e.target === ref.current) onClose?.()
        }

    return (
        <dialog
            ref={ref}
            onCancel={onClose}
            onClick={handleBackdropClick}
            className={[
                'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
                'w-[min(calc(100vw-40px),1100px)]',
                'max-h-[calc(100vh-40px)] overflow-auto',
                'rounded-l-xl rounded-tr-2xl rounded-br-2xl',
                'rounded-2xl bg-white shadow-2xl border-0 p-0', // border-0 กันเส้นขอบ default บางเบราว์เซอร์
                className,
            ].join(' ')}
        >
            {children}
        </dialog>
    )
}

export default Modal