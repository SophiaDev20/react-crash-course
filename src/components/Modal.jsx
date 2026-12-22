import './Modal.css'


function Modal() {
  return (
  <>
  <div classname="modal">
    <p classname="modal__title">Are you sure?</p>
    <div classname="modal__buttons">
      <button classname="btn btn__cancel">Cancel</button>
      <button classname="btn">Confirm</button>
    </div>
  </div>
  <div classname="backdrop" />
</>
  )
}

export default Modal