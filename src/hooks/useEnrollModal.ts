import { useState, useCallback } from 'react';

export function useEnrollModal() {
    const [showModal, setShowModal] = useState(false);
    const [enrollName, setEnrollName] = useState('');

    const openModal = useCallback(() => {
        setShowModal(true);
    }, []);

    const closeModal = useCallback(() => {
        setShowModal(false);
        setEnrollName('');
    }, []);

    return {
        showModal,
        enrollName,
        setEnrollName,
        openModal,
        closeModal,
    };
}
