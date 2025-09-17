import * as React from 'react' // React n'a pas d'export par défaut en ESM
import { useModal } from '../context/modal-context';

function Modal({modalId, title, enableCloseButton = true, enableBackdropClose = true, children}) {
	
	const {modals, closeModal} = useModal()

	if(!(modalId in modals) || !modals[modalId]) return null

	return (
		<div className='modal' onClick={() => {
			if (enableBackdropClose)
				closeModal(modalId)
			}}>
			<div className='modal-content' onClick={(e) => e.stopPropagation()}>
  			{title && <div className='modal-title'>{title}</div>}
				{children}
				{enableCloseButton && (
					<div
						className='modal-btnClose'
						onClick={() => closeModal(modalId)}
					>
						X
					</div>
				)}
			</div>
		</div>
	)
}

// export par défaut
export default Modal

// export nommé
export { Modal }
