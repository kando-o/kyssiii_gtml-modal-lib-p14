// provider for modals displayed by id
import { useEffect, useState } from 'react'
import { ModalContext } from './modal-context'
import { useLocation } from 'react-router-dom'

export const ModalProvider = ({ children }) => {
	const location = useLocation()
	const [modals, setModals] = useState({})

	const openModal = (id) => {
		setModals((prev) => ({ ...prev, [id]: true }))
	}

	const closeModal = (id) => {
		setModals((prev) => ({ ...prev, [id]: false }))
	}

	const closeAllModals = (id) => {
		setModals({})
	}

	// close all modals on location change
	useEffect(() => {
		// Si modals est un objet du type modals et que location est défini alors close
		if (Object.values(modals).some((isOpen) => isOpen) && location) {
			closeAllModals()
  	}
	}, [location])
	
	return (
		<ModalContext.Provider value={{ modals, openModal, closeModal, closeAllModals }}>
			{children}
		</ModalContext.Provider>
	)
}