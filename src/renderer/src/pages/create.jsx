import { useRef } from 'react'
import '../styles/create.css'

export default function Create() {
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const addressRef = useRef(null)
  const phoneRef = useRef(null)
  const roleRef = useRef(null)

  async function handleAddCustomer(e) {
    e.preventDefault()

    const name = nameRef.current.value
    const address = addressRef.current.value
    const email = emailRef.current.value
    const phone = phoneRef.current.value
    const role = roleRef.current.value

    if (!name || !address || !email || !phone || !role) {
      alert('Preencha todos os campos')
      return
    }

    const doc = {
      name,
      address,
      email,
      phone,
      role,
      status: true
    }

    await window.api.addCustomer(doc)

    // limpar formulário
    nameRef.current.value = ''
    addressRef.current.value = ''
    emailRef.current.value = ''
    phoneRef.current.value = ''
    roleRef.current.value = ''
  }

  return (
    <div className="create-container">
      <section className="create-content">
        <h1 className="create-title">Cadastrar novo cliente</h1>

        <form className="create-form" onSubmit={handleAddCustomer}>
          <div className="form-group">
            <label>Nome</label>
            <input type="text" ref={nameRef} />
          </div>

          <div className="form-group">
            <label>Endereço</label>
            <input type="text" ref={addressRef} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" ref={emailRef} />
          </div>

          <div className="form-group">
            <label>Cargo</label>
            <input type="text" ref={roleRef} />
          </div>

          <div className="form-group">
            <label>Telefone</label>
            <input type="text" ref={phoneRef} />
          </div>

          <button type="submit" className="btn-primary">
            Cadastrar
          </button>
        </form>
      </section>
    </div>
  )
}
