import * as React from 'react'
import { useState } from 'react'
import ReactDOM from 'react-dom/client'
import Modal  from '../src/modal/view/modal'
import { ModalContext } from '../src/modal/context/modal-context'
import { useModal } from '../src/modal/context/modal-context'
import '../src/modal/assets/style/modal.scss'

// Provider simplifié pour la demo (sans react-router)
const ModalProvider = ({ children }) => {
	const [modals, setModals] = useState({})

	const openModal = (id) => {
		setModals((prev) => ({ ...prev, [id]: true }))
	}

	const closeModal = (id) => {
		setModals((prev) => ({ ...prev, [id]: false }))		
	}

	const closeAllModals = () => {
		setModals({})
	}
	
	return (
		<ModalContext.Provider value={{ modals, openModal, closeModal, closeAllModals }}>
			{children}
		</ModalContext.Provider>
	)
}

const AppContent = () => {
	const { openModal } = useModal()

  return (
			<div>
				<h1>Demo Modal</h1>
				<button onClick={()=> openModal('employeeCreated')}>Open Modal </button>
					<Modal
					modalId="employeeCreated"
					enableBackdropClose={true}
					enableCloseButton={true}
					title="Employees"
				>
					<p>Employee Created!</p>
					<button className='modal-link' onClick={() => window.location.href = '/employees'}>View Current Employ</button>
				</Modal>
				</div>
  )
}

const App = () => {
  return (
    <ModalProvider>
      <AppContent />
    </ModalProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
